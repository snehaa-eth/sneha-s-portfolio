"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Stars } from "@react-three/drei";
import * as THREE from "three";

// Hubs are real systems; clicking one opens its case study.
const HUBS = [
  { label: "Integrity AI", id: "integrity" },
  { label: "Video recording", id: "recording" },
  { label: "Recruiter workflow", id: "calibration" },
  { label: "Search & matching", id: "retrieval" },
  { label: "CI/CD on AWS", id: "deploys" },
];
const HUB_IDX = [6, 24, 41, 59, 78];
const N = 90;
const ACCENT = "#ff5a36";
const smooth = (x) => x * x * (3 - 2 * x);
// One camera distance per chapter: intro, hackathons, StreamNFT, Proof of Skill, next.
const CAM = [7.4, 9.2, 9.6, 7.3, 8];

function openCase(id) {
  const el = document.getElementById(`case-${id}`);
  if (!el) return;
  el.open = true;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}

function build() {
  const A = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = i * 2.399963;
    const k = 2.5 + Math.sin(i * 12.9898) * 0.3;
    A.push(new THREE.Vector3(Math.cos(t) * r * k, y * k, Math.sin(t) * r * k));
  }
  // Clusters: every node joins its nearest anchor direction, pulled tight and pushed out.
  const anchors = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [0.7, 0.7, 0.7]]
    .map((a) => new THREE.Vector3(...a).normalize());
  const B = A.map((p) => {
    const d = p.clone().normalize();
    let best = anchors[0];
    let bd = -2;
    for (const a of anchors) { const dot = d.dot(a); if (dot > bd) { bd = dot; best = a; } }
    return best.clone().multiplyScalar(3.8).add(p.clone().sub(best.clone().multiplyScalar(2.5)).multiplyScalar(0.32));
  });
  const C = A.map((p) => p.clone().multiplyScalar(1.4));
  const edges = [];
  for (let i = 0; i < N; i++) {
    const near = A.map((p, j) => [j, p.distanceTo(A[i])])
      .filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, 3);
    for (const [j] of near) if (i < j) edges.push([i, j]);
  }
  return { A, B, C, edges };
}

function Network({ progress, chapter }) {
  const { A, B, C, edges } = useMemo(build, []);
  const L = useMemo(() => [A, B, C, A, A], [A, B, C]);
  const cur = useMemo(() => A.map((p) => p.clone()), [A]);
  const linePos = useMemo(() => new Float32Array(edges.length * 6), [edges]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pulses = useMemo(() => Array.from({ length: 36 }, (_, n) => ({ e: (n * 11) % edges.length, t: n / 36 })), [edges.length]);
  const group = useRef();
  const nodes = useRef();
  const dots = useRef();
  const lineGeo = useRef();
  const lineMat = useRef();
  const hubs = useRef([]);
  const { size } = useThree();
  const showHubs = chapter === 3;

  useFrame((state, dt) => {
    const t = Math.min(3.999, Math.max(0, progress.current * 4));
    const i = Math.floor(t);
    const f = smooth(t - i);
    const ease = Math.min(1, dt * 4);

    for (let n = 0; n < N; n++) {
      tmp.lerpVectors(L[i][n], L[i + 1][n], f);
      cur[n].lerp(tmp, ease);
      dummy.position.copy(cur[n]);
      dummy.scale.setScalar(HUB_IDX.includes(n) ? 0 : 1);
      dummy.updateMatrix();
      nodes.current.setMatrixAt(n, dummy.matrix);
    }
    nodes.current.instanceMatrix.needsUpdate = true;

    edges.forEach(([a, b], e) => {
      linePos[e * 6] = cur[a].x; linePos[e * 6 + 1] = cur[a].y; linePos[e * 6 + 2] = cur[a].z;
      linePos[e * 6 + 3] = cur[b].x; linePos[e * 6 + 4] = cur[b].y; linePos[e * 6 + 5] = cur[b].z;
    });
    lineGeo.current.attributes.position.needsUpdate = true;
    const lineTarget = i === 1 && f < 0.5 ? 0.04 : i === 2 ? 0.22 : 0.14;
    lineMat.current.opacity = THREE.MathUtils.lerp(lineMat.current.opacity, lineTarget, ease);

    // Signals travel faster while the product is scaling.
    const speed = t > 1.5 && t < 2.6 ? 1.1 : 0.45;
    pulses.forEach((p, n) => {
      p.t += dt * speed;
      if (p.t > 1) { p.t = 0; p.e = Math.floor(Math.random() * edges.length); }
      const [a, b] = edges[p.e];
      dummy.position.lerpVectors(cur[a], cur[b], p.t);
      dummy.scale.setScalar(Math.sin(p.t * Math.PI) * 0.05 + 0.01);
      dummy.updateMatrix();
      dots.current.setMatrixAt(n, dummy.matrix);
    });
    dots.current.instanceMatrix.needsUpdate = true;

    HUB_IDX.forEach((n, h) => {
      const g = hubs.current[h];
      if (!g) return;
      g.position.copy(cur[n]);
      const s = THREE.MathUtils.lerp(g.scale.x, showHubs ? 1 : 0.35, ease);
      g.scale.setScalar(s);
    });

    const camZ = THREE.MathUtils.lerp(CAM[i], CAM[i + 1], f);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, camZ, ease);
    const g = group.current;
    g.rotation.y += dt * (i === 2 ? 0.16 : 0.06);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.3, 0.05);
    g.position.x = THREE.MathUtils.lerp(g.position.x, size.width > 860 ? 2.1 : 0, ease);
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry ref={lineGeo}>
          <bufferAttribute attach="attributes-position" args={[linePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial ref={lineMat} color="#ffffff" transparent opacity={0.14} />
      </lineSegments>
      <instancedMesh ref={nodes} args={[null, null, N]}>
        <sphereGeometry args={[0.04, 10, 10]} />
        <meshBasicMaterial color="#d9dbe3" />
      </instancedMesh>
      <instancedMesh ref={dots} args={[null, null, pulses.length]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color={ACCENT} toneMapped={false} />
      </instancedMesh>
      {HUBS.map((hub, h) => (
        <group key={hub.id} ref={(el) => (hubs.current[h] = el)}>
          <mesh onClick={() => showHubs && openCase(hub.id)}
            onPointerOver={() => { if (showHubs) document.body.style.cursor = "pointer"; }}
            onPointerOut={() => { document.body.style.cursor = ""; }}>
            <sphereGeometry args={[0.13, 20, 20]} />
            <meshBasicMaterial color={ACCENT} toneMapped={false} />
          </mesh>
          <mesh scale={2.2}>
            <sphereGeometry args={[0.13, 16, 16]} />
            <meshBasicMaterial color={ACCENT} transparent opacity={0.15} depthWrite={false} />
          </mesh>
          {showHubs && (
            <Html center distanceFactor={9} position={[0, 0.36, 0]} zIndexRange={[5, 0]}>
              <button type="button" className="hub" onClick={() => openCase(hub.id)}>{hub.label}</button>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

export default function StoryScene({ progress, chapter }) {
  const reduced = typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas camera={{ position: [0, 0, 7.4], fov: 50 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <Stars radius={60} depth={40} count={1500} factor={3} saturation={0} fade speed={reduced ? 0 : 0.6} />
      <Network progress={progress} chapter={chapter} />
    </Canvas>
  );
}
