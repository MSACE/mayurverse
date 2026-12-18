import { useEffect, useRef } from "react";
export function useAudio(enabled: boolean, active: boolean, speed: number) {
  const audio = useRef<{
    ctx: AudioContext;
    osc: OscillatorNode;
    gain: GainNode;
  } | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    gain.gain.value = 0;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    audio.current = { ctx, osc, gain };
    void ctx.resume().catch(() => {});
    return () => {
      audio.current = null;
      osc.stop();
      void ctx.close();
    };
  }, [enabled]);
  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.osc.frequency.setTargetAtTime(
      45 + Math.abs(speed) * 8,
      a.ctx.currentTime,
      0.15,
    );
    a.gain.gain.setTargetAtTime(active ? 0.035 : 0, a.ctx.currentTime, 0.08);
  }, [active, speed, enabled]);
}
