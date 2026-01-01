import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

// Demo imports (placeholders for now)
import { HandPoseDemo } from "./demos/hand-pose/HandPoseDemo";
import { SolfegeClassifierDemo } from "./demos/solfege-classifier/SolfegeClassifierDemo";
import { ToneSynthesisDemo } from "./demos/tone-synthesis/ToneSynthesisDemo";
import { PitchDetectionDemo } from "./demos/pitch-detection/PitchDetectionDemo";
import { GenerativeVisualsDemo } from "./demos/generative-visuals/GenerativeVisualsDemo";
import { SolfegeHandsDemo } from "./demos/solfege-hands/SolfegeHandsDemo";
import { VoiceControlDemo } from "./demos/voice-control/VoiceControlDemo";
import { SpectrumArtDemo } from "./demos/spectrum-art/SpectrumArtDemo";

interface DemoInfo {
  path: string;
  name: string;
  description: string;
  status: "todo" | "in-progress" | "done";
}

const demos: DemoInfo[] = [
  {
    path: "/hand-pose",
    name: "Hand Pose Detection",
    description: "MediaPipe hand landmark detection",
    status: "todo",
  },
  {
    path: "/solfege-classifier",
    name: "Solfege Classifier",
    description: "Classify hand signs into Do-Re-Mi-Fa-Sol-La-Ti",
    status: "todo",
  },
  {
    path: "/tone-synthesis",
    name: "Tone Synthesis",
    description: "Web Audio with ADSR envelopes",
    status: "todo",
  },
  {
    path: "/pitch-detection",
    name: "Pitch Detection",
    description: "ml5.js CREPE voice pitch detection",
    status: "todo",
  },
  {
    path: "/generative-visuals",
    name: "Generative Visuals",
    description: "p5.js canvas responding to note events",
    status: "todo",
  },
  {
    path: "/solfege-hands",
    name: "Solfege Hands",
    description: "Combined: hands + voice + synth + visuals",
    status: "todo",
  },
  {
    path: "/voice-control",
    name: "Voice Control",
    description: "ElevenLabs Conversational AI controlling p5",
    status: "todo",
  },
  {
    path: "/spectrum-art",
    name: "Spectrum Art",
    description: "FFT frequency visualization",
    status: "todo",
  },
];

function Home() {
  return (
    <div className="home">
      <h1>Audio Experiments</h1>
      <p>Exploring the intersection of art, AI, and audio.</p>
      <div className="demo-grid">
        {demos.map((demo) => (
          <Link key={demo.path} to={demo.path} className="demo-card">
            <h3>{demo.name}</h3>
            <p>{demo.description}</p>
            <span className={`status status-${demo.status}`}>
              {demo.status}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function App() {
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/" className="nav-home">
          Audio Experiments
        </Link>
      </nav>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hand-pose" element={<HandPoseDemo />} />
          <Route
            path="/solfege-classifier"
            element={<SolfegeClassifierDemo />}
          />
          <Route path="/tone-synthesis" element={<ToneSynthesisDemo />} />
          <Route path="/pitch-detection" element={<PitchDetectionDemo />} />
          <Route
            path="/generative-visuals"
            element={<GenerativeVisualsDemo />}
          />
          <Route path="/solfege-hands" element={<SolfegeHandsDemo />} />
          <Route path="/voice-control" element={<VoiceControlDemo />} />
          <Route path="/spectrum-art" element={<SpectrumArtDemo />} />
        </Routes>
      </main>
    </div>
  );
}
