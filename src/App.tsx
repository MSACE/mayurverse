import { ExplorerHub } from "./components/ExplorerHub";
import { useGamepad } from "./game/useGamepad";
import { useAudio } from "./game/useAudio";
import { collect, distanceStep, tokens } from "./game/exploration";
import { useSprint } from "./game/useSprint";
import { checkpoints } from "./game/sprint";
import { DriveStick } from "./components/DriveStick";
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { zones, type Zone } from "./data/zones";
import { createController, type DriveInput } from "./vehicle/controller";
import { SceneBoundary } from "./components/SceneBoundary";
import { ZoneDialog } from "./components/ZoneDialog";
import { PortfolioView } from "./components/PortfolioView";
import { portfolio } from "./data/portfolio";
const World = lazy(() => import("./world/World"));
function nearestZone(x: number, z: number, preferred: Zone) {
  const nearest = zones.reduce((a, b) =>
    Math.hypot(x - a.x, z - a.z) <= Math.hypot(x - b.x, z - b.z) ? a : b,
  );
  return Math.hypot(x - preferred.x, z - preferred.z) <=
    Math.hypot(x - nearest.x, z - nearest.z) + 0.5
    ? preferred
    : nearest;
}
const drivingKeys = [
  "KeyW",
  "KeyS",
  "KeyA",
  "KeyD",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Space",
];
export default function App() {
  const [mode, setMode] = useState<"world" | "portfolio">(() =>
    new URLSearchParams(window.location.search).get("view") === "portfolio" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "portfolio"
      : "world",
  );
  const [rain, setRain] = useState(false);
  const [hub, setHub] = useState(false);
  const [gamepad, setGamepad] = useState(false);
  const [sound, setSound] = useState(false);
  const [remember, setRemember] = useState(() => {
    try {
      return localStorage.getItem("mayurverse-discoveries") !== null;
    } catch {
      return false;
    }
  });
  const [found, setFound] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("mayurverse-discoveries") ?? "[]",
      );
      return Array.isArray(saved)
        ? saved.filter((id: unknown) => tokens.some((t) => t.id === id))
        : [];
    } catch {
      return [];
    }
  });
  const [distance, setDistance] = useState(0);
  const lastPosition = useRef<{ x: number; z: number } | null>(null);
  const pad = useRef({ throttle: 0, steer: 0, brake: false });
  useEffect(() => {
    try {
      if (remember)
        localStorage.setItem("mayurverse-discoveries", JSON.stringify(found));
      else localStorage.removeItem("mayurverse-discoveries");
    } catch {
      /* Private browsing can block storage. */
    }
  }, [remember, found]);
  const [night, setNight] = useState(false);
  const [simpleGraphics, setSimpleGraphics] = useState(
    () => window.matchMedia("(max-width:700px)").matches,
  );
  const [projectId, setProjectId] = useState<string | undefined>();
  const [useStick, setUseStick] = useState(true);
  const analog = useRef({ throttle: 0, steer: 0 });
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [visited, setVisited] = useState<string[]>([]);
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [selected, setSelected] = useState<Zone>(zones[0]);
  const [detail, setDetail] = useState(false);
  const [failed, setFailed] = useState(false);
  const [motion, setMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [worldVisited, setWorldVisited] = useState(mode === "world");
  useEffect(() => {
    if (mode === "world") setWorldVisited(true);
  }, [mode]);
  const [telemetry, setTelemetry] = useState({ x: 7, z: 17, speed: 0 });
  const controller = useRef(createController()).current;
  const {
    sprint,
    best,
    start: startSprint,
    cancel: cancelSprint,
  } = useSprint(
    controller,
    mode === "world" &&
      !paused &&
      !detail &&
      !hub &&
      !hidden &&
      controller.state.ready,
  );
  const resetCar = useCallback(
    (x: number, z: number) => {
      cancelSprint("Run cancelled by reset or quick travel.");
      lastPosition.current = null;
      controller.reset(x, z);
      setTelemetry({ x, z, speed: 0 });
    },
    [cancelSprint, controller],
  );
  const input = useRef<DriveInput>({ throttle: 0, steer: 0, brake: false });
  const pressed = useRef(new Set<string>());
  const clear = useCallback(() => {
    pressed.current.clear();
    pad.current = { throttle: 0, steer: 0, brake: false };
    analog.current = { throttle: 0, steer: 0 };
    input.current = { throttle: 0, steer: 0, brake: false };
  }, []);
  const openZone = useCallback(
    (zone: Zone) => {
      clear();
      setProjectId(undefined);
      setSelected(zone);
      setDetail(true);
      setVisited((previous) =>
        previous.includes(zone.id) ? previous : [...previous, zone.id],
      );
    },
    [clear],
  );
  useEffect(() => {
    if (mode === "portfolio" && pendingSection) {
      const frame = requestAnimationFrame(() => {
        document
          .getElementById(pendingSection)
          ?.scrollIntoView({ block: "start" });
        setPendingSection(null);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [mode, pendingSection]);
  const sync = useCallback(() => {
    const k = pressed.current;
    input.current = {
      throttle:
        Number(k.has("KeyW") || k.has("ArrowUp")) -
          Number(k.has("KeyS") || k.has("ArrowDown")) ||
        analog.current.throttle ||
        pad.current.throttle,
      steer:
        Number(k.has("KeyA") || k.has("ArrowLeft")) -
          Number(k.has("KeyD") || k.has("ArrowRight")) ||
        analog.current.steer ||
        pad.current.steer,
      brake: k.has("Space") || pad.current.brake,
    };
  }, []);
  const onPad = useCallback(
    (throttle: number, steer: number, brake: boolean) => {
      pad.current = { throttle, steer, brake };
      sync();
    },
    [sync],
  );
  useGamepad(
    gamepad,
    mode === "world" && !paused && !detail && !hub && !hidden,
    onPad,
  );
  useAudio(
    sound,
    mode === "world" && !paused && !detail && !hub && !hidden,
    telemetry.speed,
  );
  useEffect(() => {
    const current = { x: telemetry.x, z: telemetry.z };
    if (
      mode === "world" &&
      !paused &&
      !detail &&
      !hub &&
      !hidden &&
      controller.state.ready
    ) {
      setFound((previous) => {
        const next = collect(previous, current.x, current.z);
        return next.length === previous.length ? previous : next;
      });
      if (lastPosition.current) {
        const delta = distanceStep(lastPosition.current, current);
        setDistance((d) => d + delta);
      }
    }
    lastPosition.current = current;
  }, [telemetry, mode, paused, detail, hub, hidden, controller]);
  const onStick = useCallback(
    (throttle: number, steer: number) => {
      analog.current = { throttle, steer };
      sync();
    },
    [sync],
  );
  useEffect(() => {
    const visibility = () => {
      setHidden(document.hidden);
      clear();
    };
    document.addEventListener("visibilitychange", visibility);
    return () => document.removeEventListener("visibilitychange", visibility);
  }, [clear]);
  const fail = useCallback(() => {
    setFailed(true);
    setMode("portfolio");
  }, []);
  const onMove = useCallback(
    (x: number, z: number, speed: number) => setTelemetry({ x, z, speed }),
    [],
  );
  useEffect(() => {
    clear();
    const down = (e: KeyboardEvent) => {
      if (
        mode !== "world" ||
        detail ||
        hub ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(
          (e.target as HTMLElement).tagName,
        )
      )
        return;
      if (e.code === "KeyE" && !e.repeat) {
        const state = controller.state;
        const zone = nearestZone(state.x, state.z, selected);
        if (
          Math.hypot(state.x - zone.x, state.z - zone.z) <= 9 &&
          Math.abs(state.speed) < 2
        )
          openZone(zone);
        return;
      }
      if (e.code === "KeyP") {
        if (!e.repeat) setPaused((p) => !p);
        return;
      }
      if (paused) return;
      if (drivingKeys.includes(e.code)) {
        e.preventDefault();
        pressed.current.add(e.code);
        sync();
      }
      if (e.code === "KeyR") resetCar(7, 17);
    };
    const up = (e: KeyboardEvent) => {
      pressed.current.delete(e.code);
      sync();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    document.addEventListener("visibilitychange", clear);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
      document.removeEventListener("visibilitychange", clear);
    };
  }, [
    mode,
    detail,
    hub,
    paused,
    clear,
    sync,
    controller,
    openZone,
    selected,
    resetCar,
  ]);
  const visit = (zone: Zone) => {
    clear();
    setSelected(zone);
    if (mode === "world") {
      resetCar(zone.id === "welcome" ? 7 : zone.x, zone.z + 6);
      setDetail(false);
    } else
      document
        .getElementById(zone.id)
        ?.scrollIntoView({ behavior: "instant", block: "start" });
  };
  const touch = (key: string, label: string) => (
    <button
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault();
        if (paused || detail || !controller.state.ready) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        pressed.current.add(key);
        sync();
      }}
      onPointerUp={() => {
        pressed.current.delete(key);
        sync();
      }}
      onPointerCancel={clear}
      onLostPointerCapture={() => {
        pressed.current.delete(key);
        sync();
      }}
    >
      {label}
    </button>
  );
  const nearest = nearestZone(telemetry.x, telemetry.z, selected);
  const nearby =
    Math.hypot(telemetry.x - nearest.x, telemetry.z - nearest.z) <= 9;
  return (
    <main
      className={`${mode === "world" ? "app world-mode" : "app portfolio-mode"}${night ? " night-theme" : ""}`}
    >
      <a href="#navigation" className="skip">
        Skip to navigation
      </a>
      <header>
        <a
          className="brand"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            visit(zones[0]);
          }}
          aria-label="MAYURVERSE home"
        >
          <span className="brand-mark">
            M<span>V</span>
          </span>
          <span>
            MAYUR<span className="accent">VERSE</span>
            <small>DRIVE THROUGH MY JOURNEY</small>
          </span>
        </a>
        <div className="header-actions">
          <button
            className="station-button"
            onClick={() => {
              clear();
              setHub(true);
            }}
          >
            Explorer station
          </button>
          <button
            className="day-toggle"
            aria-pressed={night}
            aria-label="Night mode"
            onClick={() => setNight((v) => !v)}
          >
            {night ? "☀ Day" : "☾ Night"}
          </button>
          <span className="phase">
            EXPLORE <span>/</span> MAKE YOUR OWN ROUTE
          </span>
          <button
            className="mode-button"
            onClick={() => {
              clear();
              setDetail(false);
              setMode(mode === "world" ? "portfolio" : "world");
            }}
            disabled={failed}
          >
            {mode === "world" ? "View portfolio" : "Explore 3D world"}{" "}
            <span aria-hidden="true">{mode === "world" ? "▤" : "◇"}</span>
          </button>
        </div>
      </header>
      {worldVisited && (
        <div
          className="scene"
          style={{ display: mode === "world" ? "block" : "none" }}
          aria-label="Interactive low-poly technology city"
        >
          <SceneBoundary onFailure={fail}>
            <Suspense fallback={null}>
              <World
                rain={rain}
                found={found}
                night={night}
                sprint={sprint}
                onProject={(id) => {
                  openZone(zones[3]);
                  setProjectId(id);
                }}
                simpleGraphics={simpleGraphics}
                active={
                  mode === "world" && !paused && !detail && !hub && !hidden
                }
                controller={controller}
                input={input}
                reducedMotion={motion}
                onMove={onMove}
                onFailure={fail}
                onSelect={openZone}
              />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
      {mode === "world" ? (
        <>
          {!controller.state.ready && (
            <section className="world-loading" role="status">
              <span className="loading-orbit" aria-hidden="true" />
              <h2>Preparing your drive</h2>
              <p>Loading the city and vehicle physics…</p>
              <button
                onClick={() => {
                  clear();
                  setMode("portfolio");
                }}
              >
                Read the portfolio now
              </button>
            </section>
          )}
          <section className="intro">
            <div className="eyebrow">
              <span /> JAVA · PYTHON · BACKEND DEVELOPMENT
            </div>
            <h1>
              Hi, I’m Mayur.
              <br />I build <em>backend systems.</em>
            </h1>
            <p>
              {portfolio.headline}
              <br />
              Welcome to {portfolio.name ?? "MAYURVERSE"}’s world.
            </p>
            <div className="intro-note">
              Personal portfolio ·{" "}
              {controller.state.ready
                ? paused
                  ? "Paused"
                  : controller.state.grounded
                    ? "Wheels on ground"
                    : "Airborne"
                : "Loading physics…"}
            </div>
          </section>
          <aside className="location">
            <span className="eyebrow">YOU’RE EXPLORING</span>
            <h2>{nearest.name}</h2>
            <button
              disabled={!nearby || Math.abs(telemetry.speed) >= 2}
              onClick={() => openZone(nearest)}
            >
              {!nearby
                ? "Drive closer to explore"
                : Math.abs(telemetry.speed) >= 2
                  ? "Brake to explore"
                  : "Explore this zone"}{" "}
              <kbd>E</kbd>
            </button>
            <p className="passport" aria-live="polite">
              {visited.length === 8
                ? "All eight zones explored"
                : `${visited.length} / 8 zones explored`}
            </p>
          </aside>
          <aside className="sprint-panel" aria-label="Skyline sprint challenge">
            <strong>Skyline sprint</strong>
            {sprint.status === "running" ? (
              <>
                <p>
                  {sprint.next} / {checkpoints.length} gates ·{" "}
                  {sprint.seconds.toFixed(1)}s{" "}
                  {paused || detail || hidden ? "· Paused" : ""}
                </p>
                <button
                  onClick={() => {
                    clear();
                    cancelSprint("Run ended. Try again whenever you like.");
                  }}
                >
                  End run
                </button>
              </>
            ) : (
              <>
                <p role="status">
                  {sprint.status === "finished"
                    ? "Finished in " + sprint.seconds.toFixed(1) + "s!"
                    : sprint.status === "cancelled"
                      ? sprint.reason
                      : "Drive north through four gold gates."}
                  {best !== null
                    ? " Session best: " + best.toFixed(1) + "s"
                    : ""}
                </p>
                <button
                  disabled={!controller.state.ready}
                  onClick={(e) => {
                    clear();
                    setPaused(false);
                    startSprint();
                    e.currentTarget.blur();
                  }}
                >
                  {sprint.status === "idle" ? "Start sprint" : "Race again"}
                </button>
              </>
            )}
          </aside>
          <aside className="map-panel" aria-label="City map">
            <div className="map-heading">
              EXPLORER MAP <span>N</span>
            </div>
            <svg
              viewBox="-80 -80 160 160"
              role="img"
              aria-label={`Vehicle position ${Math.round(telemetry.x)}, ${Math.round(telemetry.z)}`}
            >
              <circle cx="0" cy="0" r="78" fill="#d3e8a4" />
              <rect
                x="-29"
                y="-29"
                width="58"
                height="58"
                rx="2"
                fill="#b9dc83"
              />
              {[-21, -7, 7, 21].map((x) => (
                <path
                  key={x}
                  d={`M ${x} -29 V29`}
                  stroke="#7d9597"
                  strokeWidth="4"
                />
              ))}
              {[-18, -6, 6, 18].map((z) => (
                <path
                  key={z}
                  d={`M -29 ${z} H29`}
                  stroke="#7d9597"
                  strokeWidth="4"
                />
              ))}
              {zones.map((z) => (
                <rect
                  key={z.id}
                  x={z.x - 3}
                  y={z.z - 2}
                  width="6"
                  height="4"
                  rx=".7"
                  fill={z.color}
                  opacity=".65"
                />
              ))}
              {sprint.status === "running" &&
                checkpoints.map((point, i) => (
                  <circle
                    key={i}
                    cx={point.x}
                    cy={point.z}
                    r="3"
                    fill={
                      i < sprint.next
                        ? "#719b77"
                        : i === sprint.next
                          ? "#ffbb36"
                          : "#fff"
                    }
                  />
                ))}
              <circle
                cx={telemetry.x}
                cy={telemetry.z}
                r="4"
                fill="#ff764c"
                stroke="#fff"
                strokeWidth="1"
              />
            </svg>
            <div className="map-footer">
              <span>FREE EXPLORATION</span>
              <b>
                {Math.round(Math.abs(telemetry.speed) * 3.6)}{" "}
                <small>km/h</small>
              </b>
            </div>
          </aside>
          <div className="drive-help">
            <span>
              <kbd>W</kbd>
              <kbd>A</kbd>
              <kbd>S</kbd>
              <kbd>D</kbd> / arrows to drive
            </span>
            <span>
              <kbd>Space</kbd> brake
            </span>
            <button
              onClick={(e) => {
                clear();
                resetCar(7, 17);
                e.currentTarget.blur();
              }}
            >
              Reset car <kbd>R</kbd>
            </button>
            <button
              onClick={(e) => {
                clear();
                setPaused(false);
                resetCar(0, -23);
                e.currentTarget.blur();
              }}
            >
              Try ramps
            </button>
            <button
              aria-pressed={paused}
              onClick={(e) => {
                clear();
                setPaused(!paused);
                e.currentTarget.blur();
              }}
            >
              {paused ? "Resume" : "Pause"} <kbd>P</kbd>
            </button>
            <button
              aria-pressed={simpleGraphics}
              onClick={() => setSimpleGraphics((v) => !v)}
            >
              Graphics: {simpleGraphics ? "Light" : "Detailed"}
            </button>
            <button aria-pressed={motion} onClick={() => setMotion(!motion)}>
              Camera smoothing {motion ? "off" : "on"}
            </button>
          </div>
          <div
            className={`touch-controls ${useStick ? "stick-mode" : "button-mode"}`}
            aria-label="Touch driving controls"
          >
            {useStick ? (
              <DriveStick
                disabled={
                  paused || detail || hub || hidden || !controller.state.ready
                }
                onChange={onStick}
              />
            ) : (
              <div>
                {touch("KeyA", "Left")}
                {touch("KeyD", "Right")}
                {touch("KeyW", "Forward")}
                {touch("KeyS", "Reverse")}
              </div>
            )}
            <div className="touch-actions">
              {touch("Space", "Brake")}
              <button
                onClick={() => {
                  clear();
                  setUseStick((v) => !v);
                }}
              >
                {useStick ? "Use buttons" : "Use joystick"}
              </button>
            </div>
          </div>
          {detail && (
            <ZoneDialog
              projectId={projectId}
              zone={selected}
              onClose={() => setDetail(false)}
              onPortfolio={() => {
                setDetail(false);
                setPendingSection(selected.id);
                setMode("portfolio");
              }}
              onRamps={() => {
                clear();
                setDetail(false);
                setPaused(false);
                resetCar(0, -23);
              }}
            />
          )}
        </>
      ) : (
        <PortfolioView
          failed={failed}
          onExplore={() => {
            clear();
            setMode("world");
          }}
          onRamps={() => {
            clear();
            setPaused(false);
            setMode("world");
            resetCar(0, -23);
          }}
        />
      )}
      {hub && (
        <ExplorerHub
          rain={rain}
          setRain={setRain}
          onClose={() => setHub(false)}
          onTravel={(zone) => {
            setHub(false);
            visit(zone);
          }}
          found={found}
          visited={visited}
          distance={distance}
          best={best}
          gamepad={gamepad}
          setGamepad={setGamepad}
          sound={sound}
          setSound={setSound}
          remember={remember}
          setRemember={setRemember}
          onReset={() => setFound([])}
        />
      )}
      <nav id="navigation" className="navigation" aria-label="Portfolio zones">
        <span className="nav-label">QUICK TRAVEL</span>
        <div>
          {zones.map((zone) => (
            <button
              key={zone.id}
              aria-current={selected.id === zone.id ? "location" : undefined}
              onClick={(e) => {
                visit(zone);
                if (mode === "world") e.currentTarget.blur();
              }}
            >
              <span style={{ background: zone.color }} />
              {zone.short}
              {visited.includes(zone.id) && (
                <span className="visited-check" aria-label="explored">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>
    </main>
  );
}
