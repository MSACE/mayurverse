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

const Scene = lazy(() => import("./world/Scene"));
export default function App() {
  const [mode, setMode] = useState<"portfolio" | "world">(() => "portfolio");
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [failed, setFailed] = useState(false);

  const active = mode === "world" && !paused && !hidden;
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

  const select = (zone: Zone) => {
    setMode("portfolio");
    requestAnimationFrame(() =>
      document.getElementById(zone.id)?.scrollIntoView(),
    );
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
                  />
                </Suspense>
              </SceneBoundary>
            </div>
            <p className="driving-help">
              WASD / arrows to drive · Space to brake
            </p>
          </>
        )}
      </div>
    </main>
  );
}
