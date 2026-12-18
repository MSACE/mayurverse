import {
  lazy,
  Suspense,
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";
import { Profile } from "./components/Profile";
import { SceneBoundary } from "./components/SceneBoundary";
import { zones, type Zone } from "./data/zones";
import { createController, type DriveInput } from "./vehicle/controller";
import { ZoneDialog } from "./components/ZoneDialog";
import { DriveStick } from "./components/DriveStick";
import { useSprint } from "./game/useSprint";
import { collect } from "./game/exploration";
const Scene = lazy(() => import("./world/Scene"));
export default function App() {
  const [mode, setMode] = useState<"portfolio" | "world">(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "portfolio"
      : "world",
  );
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<Zone | null>(null);
  const [projectId, setProjectId] = useState<string | undefined>();
  const active = mode === "world" && !paused && !hidden && !selected;
  const controller = useRef(createController()).current;
  const input = useRef<DriveInput>({ throttle: 0, steer: 0, brake: false });
  const keys = useRef(new Set<string>());
  const analog = useRef({ throttle: 0, steer: 0 });
  const [position, setPosition] = useState({ x: 7, z: 17 });
  const clear = useCallback(() => {
    keys.current.clear();
    analog.current = { throttle: 0, steer: 0 };
    input.current = { throttle: 0, steer: 0, brake: false };
  }, []);
  const sync = useCallback(() => {
    const k = keys.current;
    input.current = {
      throttle:
        Number(k.has("KeyW") || k.has("ArrowUp")) -
          Number(k.has("KeyS") || k.has("ArrowDown")) ||
        analog.current.throttle,
      steer:
        Number(k.has("KeyA") || k.has("ArrowLeft")) -
          Number(k.has("KeyD") || k.has("ArrowRight")) || analog.current.steer,
      brake: k.has("Space"),
    };
  }, []);
  useEffect(() => {
    clear();
    const down = (e: KeyboardEvent) => {
      if (
        !active ||
        /^(INPUT|BUTTON|TEXTAREA|SELECT|A)$/.test(
          (e.target as HTMLElement).tagName,
        )
      )
        return;
      if (
        [
          "KeyW",
          "KeyA",
          "KeyS",
          "KeyD",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "Space",
        ].includes(e.code)
      ) {
        e.preventDefault();
        keys.current.add(e.code);
        sync();
      }
    };
    const up = (e: KeyboardEvent) => {
      keys.current.delete(e.code);
      sync();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      window.removeEventListener("blur", clear);
    };
  }, [active, clear, sync]);
  const move = useCallback((x: number, z: number) => setPosition({ x, z }), []);
  useEffect(() => {
    const visibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", visibility);
    return () => document.removeEventListener("visibilitychange", visibility);
  }, []);
  const fail = useCallback(() => {
    setFailed(true);
    setMode("portfolio");
  }, []);
  const { sprint, best, start, cancel } = useSprint(
    controller,
    active && controller.state.ready,
  );
  const [found, setFound] = useState<string[]>([]);
  useEffect(() => {
    if (active && controller.state.ready)
      setFound((prev) => {
        const next = collect(prev, position.x, position.z);
        return next.length === prev.length ? prev : next;
      });
  }, [position, active, controller]);
  const select = (zone: Zone) => {
    clear();
    setProjectId(undefined);
    setSelected(zone);
  };
  return (
    <main>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="toolbar">
        <strong>MAYURVERSE</strong>
        <button
          disabled={failed}
          onClick={() => setMode(mode === "world" ? "portfolio" : "world")}
        >
          {mode === "world" ? "View portfolio" : "Explore 3D world"}
        </button>
        <button onClick={() => setPaused((v) => !v)}>
          {paused ? "Resume" : "Pause"}
        </button>
        <button
          onClick={() => {
            clear();
            cancel("Run cancelled by reset.");
            controller.reset(7, 17);
          }}
        >
          Reset car
        </button>
      </div>
      <div id="content">
        {mode === "portfolio" ? (
          <Profile />
        ) : (
          <>
            <div className="city-scene">
              <SceneBoundary onFailure={fail}>
                <Suspense fallback={<p>Loading city…</p>}>
                  <Scene
                    active={active}
                    onSelect={select}
                    onFailure={fail}
                    input={input}
                    controller={controller}
                    onMove={move}
                    onProject={(id) => {
                      select(zones[3]);
                      setProjectId(id);
                    }}
                    sprint={sprint}
                    found={found}
                  />
                </Suspense>
              </SceneBoundary>
            </div>
            <p className="driving-help">
              WASD / arrows to drive · Space to brake
            </p>
            <nav className="travel" aria-label="Quick travel">
              {zones.map((zone) => (
                <button
                  key={zone.id}
                  onClick={() => {
                    clear();
                    cancel("Run cancelled by quick travel.");
                    controller.reset(
                      zone.id === "welcome" ? 7 : zone.x,
                      zone.z + 6,
                    );
                  }}
                >
                  {zone.short}
                </button>
              ))}
            </nav>
            {selected && (
              <ZoneDialog
                zone={selected}
                projectId={projectId}
                onClose={() => setSelected(null)}
                onPortfolio={() => {
                  setSelected(null);
                  setMode("portfolio");
                  requestAnimationFrame(() =>
                    document.getElementById(selected.id)?.scrollIntoView(),
                  );
                }}
                onRamps={() => {
                  setSelected(null);
                  cancel("Run cancelled by travel.");
                  controller.reset(0, -23);
                }}
              />
            )}
            <div className="mobile-drive">
              <DriveStick
                disabled={!active || !controller.state.ready}
                onChange={(throttle, steer) => {
                  analog.current = { throttle, steer };
                  sync();
                }}
              />
              <button
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  keys.current.add("Space");
                  sync();
                }}
                onPointerUp={() => {
                  keys.current.delete("Space");
                  sync();
                }}
                onPointerCancel={clear}
                onLostPointerCapture={() => {
                  keys.current.delete("Space");
                  sync();
                }}
              >
                Brake
              </button>
            </div>
            <aside className="challenge">
              <strong>Skyline sprint</strong>
              <p>
                {sprint.status === "running"
                  ? sprint.next +
                    "/4 gates · " +
                    sprint.seconds.toFixed(1) +
                    "s"
                  : sprint.status === "finished"
                    ? "Finished in " + sprint.seconds.toFixed(1) + "s"
                    : "Drive through four gates in order."}
              </p>
              <button
                disabled={!controller.state.ready}
                onClick={() => {
                  clear();
                  setPaused(false);
                  start();
                }}
              >
                Start sprint
              </button>
              <p>
                Best: {best === null ? "—" : best.toFixed(1) + "s"} ·
                Discoveries: {found.length}/5
              </p>
            </aside>
          </>
        )}
      </div>
    </main>
  );
}
