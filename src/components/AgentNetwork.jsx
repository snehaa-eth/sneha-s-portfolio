"use client";
import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Stars } from "@react-three/drei";
import * as THREE from "three";

// Five labelled hubs are my real systems; clicking one opens its case study.
const HUBS = [
  { label: "Integrity AI", id: "integrity" },
  { label: "Recording", id: "recording" },
  { label: "Recruiter agent", id: "calibration" },
  { label: "pgvector RAG", id: "retrieval" },
  { label: "CI/CD", id: "deploys" },
];
const N = 70;
const ACCENT = "#ff5a36";

function openCase(id) {
  const el = document.getElementById(`case-${id}`);
  if (!el) return;
  el.open = true;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}

function build() {
  // Fibonacci sphere for even spacing, jittered so it reads as organic.
  const pts = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = i * 2.399963;
    const k = 2.6 + Math.sin(i * 12.9898) * 0.35;
    pts.push(new THREE.Vector3(Math.cos(t) * r * k, y * k, Math.sin(t) * r * k));
  }
  const edges = [];
  for (let i = 0; i < N; i++) {
    const near = pts
      .map((p, j) => [j, p.distanceTo(pts[i])])
      .filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 3);
    for (const [j] of near) if (i < j) edges.push([i, j]);
  }
  const hubIdx = [3, 17, 33, 48, 62];
  return { pts, edges, hubIdx };
}

function Pulses({ pts, edges }) {
  const ref = useRef();
  const count = 28;
  const state = useMemo(
    () => Array.from({ length: count }, (_, n) => ({ e: (n * 7) % edges.length, t: Math.random() })),
    [edges.length]
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((_, dt) => {
    state.forEach((s, n) => {
      s.t += dt * 0.45;
      if (s.t > 1) { s.t = 0; s.e = Math.floor(Math.random() * edges.length); }
      const [a, b] = edges[s.e];
      dummy.position.lerpVectors(pts[a], pts[b], s.t);
      dummy.scale.setScalar(Math.sin(s.t * Math.PI) * 0.05 + 0.01);
      dummy.updateMatrix();
      ref.current.setMatrixAt(n, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color={ACCENT} toneMapped={false} />
    </instancedMesh>
  );
}

function Network({ reduced }) {
  const group = useRef();
  const [hover, setHover] = useState(null);
  const { pts, edges, hubIdx } = useMemo(build, []);
  const lines = useMemo(() => {
    const arr = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], n) => {
      arr.set([pts[a].x, pts[a].y, pts[a].z, pts[b].x, pts[b].y, pts[b].z], n * 6);
    });
    return arr;
  }, [pts, edges]);

  useFrame(({ pointer }, dt) => {
    const g = group.current;
    if (!reduced) g.rotation.y += dt * 0.08;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, pointer.y * 0.35, 0.05);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -pointer.x * 0.15, 0.05);
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.14} />
      </lineSegments>

      {pts.map((p, i) => {
        const h = hubIdx.indexOf(i);
        if (h >= 0) return null;
        return (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.035, 10, 10]} />
            <meshBasicMaterial color="#d9dbe3" />
          </mesh>
        );
      })}

      {hubIdx.map((i, h) => {
        const hub = HUBS[h];
        const on = hover === h;
        return (
          <group key={hub.id} position={pts[i]}>
            <mesh
              scale={on ? 1.5 : 1}
              onPointerOver={(e) => { e.stopPropagation(); setHover(h); document.body.style.cursor = "pointer"; }}
              onPointerOut={() => { setHover(null); document.body.style.cursor = ""; }}
              onClick={() => openCase(hub.id)}
            >
              <sphereGeometry args={[0.12, 20, 20]} />
              <meshBasicMaterial color={ACCENT} toneMapped={false} />
            </mesh>
            <mesh scale={on ? 2.6 : 2}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshBasicMaterial color={ACCENT} transparent opacity={0.15} depthWrite={false} />
            </mesh>
            <Html center distanceFactor={9} position={[0, 0.34, 0]} zIndexRange={[5, 0]}>
              <button type="button" className={`hub${on ? " on" : ""}`}
                onMouseEnter={() => setHover(h)} onMouseLeave={() => setHover(null)}
                onClick={() => openCase(hub.id)}>
                {hub.label}
              </button>
            </Html>
          </group>
        );
      })}

      <Pulses pts={pts} edges={edges} />
    </group>
  );
}

export default function AgentNetwork() {
  const reduced = typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas camera={{ position: [0, 0, 7.2], fov: 50 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <Stars radius={60} depth={40} count={1500} factor={3} saturation={0} fade speed={reduced ? 0 : 0.6} />
      <Network reduced={reduced} />
    </Canvas>
  );
}
