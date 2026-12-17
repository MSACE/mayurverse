import { useState } from "react";
const examples = [
  {
    title: "Voice conversation",
    steps: [
      "Microphone: capture PCM audio",
      "WebSocket: stream to FastAPI",
      "Whisper: transcribe speech",
      "Model: stream response tokens",
      "TTS: return speech sentence by sentence",
    ],
    note: "VoiFlow · From speech to response.",
  },
  {
    title: "Nearby carpool",
    steps: [
      "Client: submit route and destination",
      "Spring Boot: validate request",
      "PostGIS: query route corridor",
      "Redis: cache frequently requested results",
      "API: return matching rides",
    ],
    note: "CarVio · From route to matching ride.",
  },
  {
    title: "Telecom pipeline",
    steps: [
      "Generate synthetic call records",
      "Kestra: orchestrate workflow",
      "Python: validate and transform",
      "PostgreSQL: store structured records",
      "Charts: summarize call patterns",
    ],
    note: "Telecom Analytics · From synthetic call records to insights.",
  },
];
export function SkillsLab() {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const item = examples[selected];
  return (
    <section className="skills-lab">
      <h3>Inside the system</h3>
      <label>
        Choose a practical example
        <select
          value={selected}
          onChange={(e) => {
            setSelected(Number(e.target.value));
            setStep(0);
          }}
        >
          {examples.map((e, i) => (
            <option key={e.title} value={i}>
              {e.title}
            </option>
          ))}
        </select>
      </label>
      <ol>
        {item.steps.map((s, i) => (
          <li key={s} style={{ opacity: i <= step ? 1 : 0.4 }}>
            {s}
          </li>
        ))}
      </ol>
      <button onClick={() => setStep((s) => (s + 1) % item.steps.length)}>
        {step === item.steps.length - 1 ? "Restart walkthrough" : "Next step"}
      </button>
      <p>{item.note}</p>
    </section>
  );
}
