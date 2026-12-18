import { useEffect } from "react";
import { axis } from "./exploration";
export function useGamepad(
  enabled: boolean,
  active: boolean,
  onInput: (throttle: number, steer: number, brake: boolean) => void,
) {
  useEffect(() => {
    if (!enabled || !active) {
      onInput(0, 0, false);
      return;
    }
    let frame = 0;
    const tick = () => {
      const pad = Array.from(navigator.getGamepads?.() ?? []).find(
        (p) => p?.mapping === "standard",
      );
      if (pad && document.hasFocus()) {
        onInput(
          (pad.buttons[7]?.value ?? 0) - (pad.buttons[6]?.value ?? 0) ||
            -axis(pad.axes[1] ?? 0),
          -axis(pad.axes[0] ?? 0),
          !!pad.buttons[0]?.pressed,
        );
      } else onInput(0, 0, false);
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(frame);
      onInput(0, 0, false);
    };
  }, [enabled, active, onInput]);
}
