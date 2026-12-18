import { Canvas } from "@react-three/fiber";
import City from "./City";
import Landscape from "./Landscape";
import type { Zone } from "../data/zones";
import type { DriveInput, VehicleController } from "../vehicle/controller";

import { SUV } from "../vehicle/SUV";
import { DrivingCourse } from "./DrivingCourse";
import { ProjectExhibits } from "./ProjectExhibits";
import { SprintGates } from "./SprintGates";
import { Discoveries } from "./Discoveries";
import type { Sprint } from "../game/sprint";
export default function Scene({
  active,
  onSelect,
  onFailure,
  input,
  controller,
  onMove,
  onProject,
  sprint,
  found,
}: {
  active: boolean;
  onSelect: (zone: Zone) => void;
  onFailure: () => void;
  input: React.RefObject<DriveInput>;
  controller: VehicleController;
  onMove: (x: number, z: number, speed: number) => void;
  onProject: (id: string) => void;
  sprint: Sprint;
  found: string[];
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "demand"}
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [22, 26, 45], fov: 48 }}
      fallback={<p>Open the portfolio view to read about my work.</p>}
    >
      <color attach="background" args={["#b9e9f5"]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[15, 35, 20]} intensity={1.8} castShadow />
      <Landscape night={false} reducedMotion={false} />
      <City night={false} onSelect={onSelect} />
      <DrivingCourse />
      <SUV
        active={active}
        controller={controller}
        input={input}
        reducedMotion={false}
        onMove={onMove}
        onFailure={onFailure}
      />
      <ProjectExhibits onSelect={onProject} />
      <SprintGates sprint={sprint} />
      <Discoveries found={found} />
    </Canvas>
  );
}
