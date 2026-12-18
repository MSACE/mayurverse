import { Weather } from "./Weather";
import { NamePlaza } from "./NamePlaza";
import { Discoveries } from "./Discoveries";
import { NightSky } from "./NightSky";
import { CityDetails } from "./CityDetails";
import { SprintGates } from "./SprintGates";
import { ProjectExhibits } from "./ProjectExhibits";
import type { Sprint } from "../game/sprint";
import { Landmarks } from "./Landmarks";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import City from "./City";
import { DrivingCourse } from "./DrivingCourse";
import Landscape from "./Landscape";
import { SUV } from "../vehicle/SUV";
import type { VehicleController, DriveInput } from "../vehicle/controller";
import type { Zone } from "../data/zones";
function ContextMonitor({ onFailure }: { onFailure: () => void }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onFailure);
    return () => canvas.removeEventListener("webglcontextlost", onFailure);
  }, [gl, onFailure]);
  return null;
}
export default function World({
  controller,
  input,
  reducedMotion,
  onMove,
  onSelect,
  onFailure,
  active,
  simpleGraphics,
  sprint,
  onProject,
  night,
  found,
  rain,
}: {
  controller: VehicleController;
  input: React.RefObject<DriveInput>;
  reducedMotion: boolean;
  onMove: (x: number, z: number, speed: number) => void;
  onSelect: (zone: Zone) => void;
  onFailure: () => void;
  active: boolean;
  simpleGraphics: boolean;
  sprint: Sprint;
  onProject: (id: string) => void;
  night: boolean;
  found: string[];
  rain: boolean;
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "demand"}
      shadows={!simpleGraphics}
      dpr={simpleGraphics ? 1 : [1, 1.5]}
      camera={{ position: [22, 26, 45], fov: 48, near: 0.1, far: 250 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      fallback={
        <div className="canvas-error">
          3D is unavailable. Open the portfolio view above.
        </div>
      }
    >
      <ContextMonitor onFailure={onFailure} />
      <color attach="background" args={[night ? "#111c38" : "#b9e9f5"]} />
      <fog attach="fog" args={[night ? "#111c38" : "#b9e9f5", 100, 240]} />
      <ambientLight intensity={night ? 0.4 : 0.45} />
      <hemisphereLight
        args={[
          night ? "#90a7f0" : "#e4f8ff",
          night ? "#24304c" : "#b5d486",
          night ? 0.65 : 0.9,
        ]}
      />
      <directionalLight
        position={[15, 35, 20]}
        intensity={night ? 0.65 : 1.8}
        color={night ? "#b0c4ff" : "#ffffff"}
        castShadow={!simpleGraphics}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-45}
        shadow-camera-right={45}
        shadow-camera-top={45}
        shadow-camera-bottom={-45}
      />
      <Suspense fallback={null}>
        <Landscape night={night} reducedMotion={reducedMotion} />
        <City night={night} onSelect={onSelect} />
        <CityDetails night={night} />
        <NightSky night={night} />
        <Landmarks />
        <NamePlaza />
        <Weather enabled={rain} active={active} reducedMotion={reducedMotion} />
        <Discoveries found={found} />
        <ProjectExhibits onSelect={onProject} />
        <SprintGates sprint={sprint} />
        <DrivingCourse />
        <SUV
          active={active}
          controller={controller}
          input={input}
          reducedMotion={reducedMotion}
          onMove={onMove}
          onFailure={onFailure}
        />
      </Suspense>
    </Canvas>
  );
}
