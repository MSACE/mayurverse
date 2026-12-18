import { useEffect, useRef, useState, type PointerEvent } from 'react';

export function DriveStick({
  disabled,
  onChange,
}: {
  disabled: boolean;
  onChange: (throttle: number, steer: number) => void;
}) {
  const pointer = useRef<number | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const release = () => {
    pointer.current = null;
    setPosition({ x: 0, y: 0 });
    onChange(0, 0);
  };
  useEffect(() => {
    if (disabled) {
      pointer.current = null;
      setPosition({ x: 0, y: 0 });
      onChange(0, 0);
    }
  }, [disabled, onChange]);
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled || pointer.current !== e.pointerId) return;
    const r = e.currentTarget.getBoundingClientRect(),
      radius = r.width * 0.32;
    let x = (e.clientX - r.left - r.width / 2) / radius,
      y = (e.clientY - r.top - r.height / 2) / radius;
    const length = Math.hypot(x, y);
    if (length > 1) {
      x /= length;
      y /= length;
    }
    setPosition({ x: x * radius, y: y * radius });
    const deadzone = (v: number) =>
      Math.abs(v) < 0.15 ? 0 : (Math.sign(v) * (Math.abs(v) - 0.15)) / 0.85;
    onChange(-deadzone(y), -deadzone(x));
  };
  return (
    <button
      className="drive-stick"
      aria-label="Driving joystick: drag up to accelerate, down to reverse, left or right to steer"
      disabled={disabled}
      onPointerDown={(e) => {
        if (disabled || pointer.current !== null) return;
        e.preventDefault();
        pointer.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e);
      }}
      onPointerMove={move}
      onPointerUp={(e) => {
        if (pointer.current === e.pointerId) release();
      }}
      onPointerCancel={release}
      onLostPointerCapture={release}
    >
      <span className="stick-axis" aria-hidden="true">
        ↑<br />← &nbsp; →<br />↓
      </span>
      <span
        className="stick-knob"
        style={{ transform: `translate(${position.x}px,${position.y}px)` }}
        aria-hidden="true"
      />
    </button>
  );
}
