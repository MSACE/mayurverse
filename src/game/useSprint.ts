import { useCallback, useEffect, useRef, useState } from "react";
import type { VehicleController } from "../vehicle/controller";
import { advanceSprint, cancelSprint, newSprint, type Sprint } from "./sprint";
const idle: Sprint = { ...newSprint(), status: "idle" };
export function useSprint(controller: VehicleController, active: boolean) {
  const [sprint, setSprint] = useState<Sprint>(idle);
  const current = useRef(idle);
  const recovery = useRef(0);
  const [best, setBest] = useState<number | null>(null);
  const publish = useCallback((value: Sprint) => {
    current.current = value;
    setSprint(value);
  }, []);
  const cancel = useCallback(
    (reason: string) => publish(cancelSprint(current.current, reason)),
    [publish],
  );
  const start = () => {
    controller.reset(7, 23);
    recovery.current = controller.state.recovered;
    publish(newSprint());
  };
  useEffect(() => {
    if (!active) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now(),
        dt = Math.min((now - last) / 1000, 0.25);
      last = now;
      if (current.current.status !== "running") return;
      if (controller.state.recovered !== recovery.current) {
        publish(
          cancelSprint(
            current.current,
            "Vehicle recovered. Start again for a clean run.",
          ),
        );
        return;
      }
      const value = advanceSprint(
        current.current,
        { x: controller.state.x, z: controller.state.z },
        dt,
      );
      publish(value);
      if (value.status === "finished")
        setBest((previous) =>
          previous === null ? value.seconds : Math.min(previous, value.seconds),
        );
    }, 100);
    return () => clearInterval(timer);
  }, [active, controller]);
  return { sprint, best, start, cancel };
}
