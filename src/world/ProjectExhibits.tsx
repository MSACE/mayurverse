import { Billboard } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { portfolio } from "../data/portfolio";
function Exhibit({
  title,
  index,
  onSelect,
}: {
  title: string;
  index: number;
  onSelect: () => void;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 220;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = ["#fff0c9", "#e1f4e5", "#e3eaff", "#fbe4df", "#eae2fa"][
      index % 5
    ];
    ctx.fillRect(0, 0, 512, 220);
    ctx.fillStyle = "#284b41";
    ctx.textAlign = "center";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText(
      title === "Telecom Analytics Pipeline" ? "Telecom Analytics" : title,
      256,
      105,
    );
    ctx.font = "24px sans-serif";
    ctx.fillText("EXPLORE PROJECT  →", 256, 160);
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, [title, index]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <group position={[8.8 + index * 2.15, 1.5, 4]}>
      <mesh position={[0, -0.8, 0]}>
        <boxGeometry args={[0.12, 1.5, 0.12]} />
        <meshStandardMaterial color="#517369" />
      </mesh>
      <Billboard>
        <mesh
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
        >
          <planeGeometry args={[2.05, 1]} />
          <meshBasicMaterial map={texture} side={2} />
        </mesh>
      </Billboard>
    </group>
  );
}
export function ProjectExhibits({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {
  return (
    <group>
      {portfolio.projects.map((p, i) => (
        <Exhibit
          key={p.id}
          title={p.title}
          index={i}
          onSelect={() => onSelect(p.id)}
        />
      ))}
    </group>
  );
}
