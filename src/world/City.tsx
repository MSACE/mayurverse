import { Billboard } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";
import { zones, type Zone } from "../data/zones";
function ZoneLabel({
  zone,
  onSelect,
}: {
  zone: Zone;
  onSelect: (zone: Zone) => void;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 100;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fffef2";
    ctx.fillRect(0, 0, 512, 100);
    ctx.strokeStyle = "#d4e3ba";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 96);
    ctx.fillStyle = zone.color;
    ctx.beginPath();
    ctx.arc(35, 50, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#243f48";
    ctx.font = "700 48px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(zone.short, 280, 50);
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, [zone]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <Billboard position={[0, zone.id === "experience" ? 9 : 6, 0]}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(zone);
        }}
      >
        <planeGeometry args={[5, 1]} />
        <meshBasicMaterial map={texture} transparent depthTest={false} />
      </mesh>
    </Billboard>
  );
}
function Box({
  position,
  size,
  color,
  glow = false,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  glow?: boolean;
}) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={glow ? color : "#000000"}
        emissiveIntensity={glow ? 0.65 : 0}
        roughness={0.65}
      />
    </mesh>
  );
}
function Building({
  x,
  z,
  height,
  color,
  night,
}: {
  x: number;
  z: number;
  height: number;
  color: string;
  night: boolean;
}) {
  return (
    <group position={[x, 0, z]}>
      <Box
        position={[0, height / 2, 0]}
        size={[3, height, 3.1]}
        color={color}
      />
      <Box
        position={[0, height + 0.12, 0]}
        size={[3.3, 0.24, 3.4]}
        color="#fff6db"
      />
      {Array.from({ length: Math.floor(height / 0.85) }, (_, i) => (
        <group key={i}>
          <Box
            position={[0, 0.65 + i * 0.85, 1.56]}
            size={[2.6, 0.22, 0.025]}
            color={night ? "#ffc978" : "#397e9c"}
            glow={night}
          />
          <Box
            position={[1.51, 0.65 + i * 0.85, 0]}
            size={[0.025, 0.22, 2.6]}
            color={night ? "#ffc978" : "#397e9c"}
            glow={night}
          />
        </group>
      ))}
      <Box
        position={[0, height + 0.45, 0]}
        size={[1.4, 0.5, 1.4]}
        color="#ffcd62"
      />
    </group>
  );
}
export default function City({
  onSelect,
  night,
}: {
  onSelect: (zone: Zone) => void;
  night: boolean;
}) {
  return (
    <group>
      <Box position={[0, -0.75, 0]} size={[60, 1.5, 60]} color="#d6bf8e" />
      <Box position={[0, 0.01, 0]} size={[58, 0.04, 58]} color="#9ad96a" />
      {[-21, -7, 7, 21].map((x) => (
        <Box
          key={"roadx" + x}
          position={[x, 0.05, 0]}
          size={[4, 0.08, 58]}
          color="#738a8d"
        />
      ))}
      {[-18, -6, 6, 18].map((z) => (
        <group key={z}>
          <Box position={[0, 0.06, z]} size={[58, 0.08, 4]} color="#738a8d" />
          {Array.from({ length: 19 }, (_, i) => (
            <Box
              key={i}
              position={[-27 + i * 3, 0.11, z]}
              size={[1.2, 0.02, 0.08]}
              color="#fff5d4"
            />
          ))}
        </group>
      ))}
      {zones.map((zone, i) => (
        <group key={zone.id} position={[zone.x, 0, zone.z]}>
          <Box position={[0, 0.18, 0]} size={[9, 0.3, 7.5]} color="#fff1ce" />
          <Box
            position={[0, 0.36, 3.5]}
            size={[8.7, 0.04, 0.1]}
            color={zone.color}
            glow
          />
          {zone.id === "welcome" ? (
            <group>
              <mesh position={[0, 1.3, 0]} rotation={[0, Math.PI / 4, 0]}>
                <octahedronGeometry args={[1.5, 0]} />
                <meshStandardMaterial
                  color="#ffbf36"
                  emissive="#ffad18"
                  emissiveIntensity={0.15}
                  metalness={0.7}
                  roughness={0.2}
                />
              </mesh>
              <Box position={[0, 0.6, 0]} size={[3, 0.5, 3]} color="#ef9970" />
            </group>
          ) : zone.id === "playground" ? (
            <group>
              {[0, 1, 2].map((n) => (
                <Box
                  key={n}
                  position={[-2 + n * 2, 0.5 + n * 0.3, 0]}
                  size={[1.4, 0.3 + n * 0.6, 3]}
                  color={zone.color}
                />
              ))}
            </group>
          ) : (
            <>
              <Building
                night={night}
                x={-2}
                z={-0.7}
                height={i === 4 ? 7 : 3 + i * 0.25}
                color={zone.color}
              />
              <Building
                night={night}
                x={1.6}
                z={0.3}
                height={i === 4 ? 4.5 : 2.1}
                color={zone.color}
              />
            </>
          )}
          <ZoneLabel zone={zone} onSelect={onSelect} />
        </group>
      ))}
      {Array.from({ length: 20 }, (_, i) => {
        const x = -26 + (i % 10) * 5.7;
        const z = i < 10 ? -26 : 26;
        return (
          <group key={i} position={[x, 0, z]}>
            <Box
              position={[0, 0.65, 0]}
              size={[0.25, 1.3, 0.25]}
              color="#b3824d"
            />
            <mesh position={[0, 1.8, 0]} castShadow>
              <coneGeometry args={[0.85, 2, 5]} />
              <meshStandardMaterial color={i % 2 ? "#54ad4e" : "#8dce4c"} />
            </mesh>
          </group>
        );
      })}
      {[-23, -9, 9, 23].flatMap((x) =>
        [-20, 4, 20].map((z) => (
          <group key={`${x},${z}`} position={[x, 0, z]}>
            <Box
              position={[0, 1.5, 0]}
              size={[0.12, 3, 0.12]}
              color="#f6f1d5"
            />
            <Box
              position={[0.4, 3, 0]}
              size={[1, 0.12, 0.35]}
              color="#ffe49a"
              glow={night}
            />
          </group>
        )),
      )}
    </group>
  );
}
