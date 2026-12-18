import { useEffect, useRef, useState } from "react";
import { zones, type Zone } from "../data/zones";
import { tokens } from "../game/exploration";
import { portfolio } from "../data/portfolio";
const answers = [
  ["Tell me about yourself", portfolio.introduction ?? ""],
  ["What roles interest you?", portfolio.opportunities ?? ""],
  [
    "Describe your Java experience",
    "I worked with Java technologies during my Aurionpro internship on the Jan Aadhaar project. My portfolio includes Spring Boot backend projects.",
  ],
  [
    "How would you explain VoiFlow?",
    "VoiFlow explores real-time voice interaction using FastAPI, WebSockets, speech transcription and synthesized speech.",
  ],
  [
    "What would you improve next?",
    "I would validate behavior under concurrent load, measure latency across each service boundary, and document failure handling.",
  ],
];
export function ExplorerHub({
  rain,
  setRain,
  onClose,
  onTravel,
  found,
  visited,
  distance,
  best,
  gamepad,
  setGamepad,
  sound,
  setSound,
  remember,
  setRemember,
  onReset,
}: {
  rain: boolean;
  setRain: (v: boolean) => void;
  onClose: () => void;
  onTravel: (z: Zone) => void;
  found: string[];
  visited: string[];
  distance: number;
  best: number | null;
  gamepad: boolean;
  setGamepad: (v: boolean) => void;
  sound: boolean;
  setSound: (v: boolean) => void;
  remember: boolean;
  setRemember: (v: boolean) => void;
  onReset: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState("Map");
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    dialog.current?.showModal();
    return () => {
      dialog.current?.close();
      trigger?.focus();
    };
  }, []);
  return (
    <dialog
      className="zone-dialog explorer-hub"
      ref={dialog}
      aria-labelledby="hub-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-top">
        <h2 id="hub-title">Explorer station</h2>
        <button autoFocus onClick={onClose} aria-label="Close explorer station">
          ×
        </button>
      </div>
      <div className="hub-tabs">
        {["Map", "Journey", "Interview", "Settings"].map((t) => (
          <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="dialog-body">
        {tab === "Map" ? (
          <>
            <p>
              Choose a destination to travel there. Gold diamonds mark
              discoveries; drive within three metres to collect them.
            </p>
            <svg
              className="expanded-map"
              viewBox="-80 -80 160 160"
              aria-label="Island map with portfolio zones and discoveries"
              role="img"
            >
              <rect
                x="-80"
                y="-80"
                width="160"
                height="160"
                rx="15"
                fill="#b6e4ec"
              />
              <circle r="73" fill="#bddc8b" />
              {[-21, -7, 7, 21].map((x) => (
                <path
                  key={x}
                  d={"M " + x + " -30 V30"}
                  stroke="#7d9597"
                  strokeWidth="3"
                />
              ))}
              {[-18, -6, 6, 18].map((z) => (
                <path
                  key={z}
                  d={"M -30 " + z + " H30"}
                  stroke="#7d9597"
                  strokeWidth="3"
                />
              ))}
              {zones.map((z, i) => (
                <g key={z.id}>
                  <circle cx={z.x} cy={z.z} r="4" fill={z.color} />
                  <text x={z.x} y={z.z + 1.5} textAnchor="middle" fontSize="5">
                    {i + 1}
                  </text>
                </g>
              ))}
              {tokens.map((t) => (
                <text
                  key={t.id}
                  x={t.x}
                  y={t.z}
                  fontSize="8"
                  fill={found.includes(t.id) ? "#38765b" : "#a45d00"}
                >
                  {found.includes(t.id) ? "✓" : "◆"}
                </text>
              ))}
            </svg>
            <div className="hub-destinations">
              {zones.map((z, i) => (
                <button key={z.id} onClick={() => onTravel(z)}>
                  {i + 1}. {z.name}
                </button>
              ))}
            </div>
          </>
        ) : tab === "Journey" ? (
          <>
            <h3>Your exploration</h3>
            <p>Your progress during this visit.</p>
            <div className="journey-stats">
              <strong>
                {visited.length}/8<small>Zones opened this visit</small>
              </strong>
              <strong>
                {found.length}/5<small>Discoveries</small>
              </strong>
              <strong>
                {Math.round(distance)} m<small>Driven this visit</small>
              </strong>
              <strong>
                {best === null ? "—" : best.toFixed(1) + "s"}
                <small>Session sprint best</small>
              </strong>
            </div>
            <h3>Achievements</h3>
            <ul>
              <li>
                {visited.length === 8 ? "✓" : "○"} City scholar: open all eight
                zones
              </li>
              <li>
                {best !== null ? "✓" : "○"} Sprint finisher: complete the four
                gates
              </li>
              <li>
                {found.length === 5 ? "✓" : "○"} Island explorer: collect all
                five diamonds
              </li>
            </ul>
            <ul>
              {tokens.map((t) => (
                <li key={t.id}>
                  {found.includes(t.id) ? "✓" : "◇"} {t.name}
                </li>
              ))}
            </ul>
          </>
        ) : tab === "Interview" ? (
          <>
            <h3>Meet Mayur</h3>
            <p>My background, interests and approach to building software.</p>
            {answers.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
            <a className="content-link" href="mailto:mayurace007@gmail.com">
              Arrange a conversation
            </a>
          </>
        ) : (
          <>
            <h3>Make yourself comfortable</h3>
            <label>
              <input
                type="checkbox"
                checked={rain}
                onChange={(e) => setRain(e.target.checked)}
              />{" "}
              Light rain
            </label>
            <label>
              <input
                type="checkbox"
                checked={gamepad}
                onChange={(e) => setGamepad(e.target.checked)}
              />{" "}
              Enable standard gamepad
            </label>
            <p>
              Connect a controller and press a button. Left stick steers/drives,
              right trigger accelerates, left trigger reverses, A brakes.
              Keyboard and touch remain available.
            </p>
            <label>
              <input
                type="checkbox"
                checked={sound}
                onChange={(e) => setSound(e.target.checked)}
              />{" "}
              Engine sound
            </label>
            <p>
              Quiet synthesized audio, off by default. Sound pauses with the
              game, open panels, or a hidden page.
            </p>
            <label>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />{" "}
              Remember discoveries on this device
            </label>
            <p>
              Save discoveries on this device. Turn off to clear saved progress.
            </p>
            <button onClick={onReset}>Reset discoveries</button>
          </>
        )}
      </div>
      <div className="dialog-footer">
        <button onClick={onClose}>Back to exploring</button>
      </div>
    </dialog>
  );
}
