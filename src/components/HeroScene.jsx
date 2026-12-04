"use client";
import dynamic from "next/dynamic";

const AgentNetwork = dynamic(() => import("./AgentNetwork"), {
  ssr: false,
  loading: () => <div className="sceneload" aria-hidden="true" />,
});

export default function HeroScene() {
  return (
    <div className="scene" aria-label="3D network of the AI systems I build. Click a red node to open its case study.">
      <AgentNetwork />
      <p className="scenehint">Drag your cursor · click a red node</p>
    </div>
  );
}
