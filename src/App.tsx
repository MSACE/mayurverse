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

const Scene = lazy(() => import("./world/Scene"));
export default function App() {
  const [mode, setMode] = useState<"portfolio" | "world">(() => "portfolio");
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [failed, setFailed] = useState(false);

  const active = mode === "world" && !paused && !hidden;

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
      </div>
      <div id="content">
        {mode === "portfolio" ? (
          <Profile />
        ) : (
          <>
            <div className="city-scene">
              <SceneBoundary onFailure={fail}>
                <Suspense fallback={<p>Loading city…</p>}>
                  <Scene active={active} onSelect={select} onFailure={fail} />
                </Suspense>
              </SceneBoundary>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
