import { Routes, Route, Link } from "react-router-dom";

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
  color: string;
}

// Curated palette - deep rich colors with high APCA contrast against stone-50 text
const cardColors = [
  "bg-[#1E3A5F]", // deep navy
  "bg-[#7C3AED]", // vivid purple
  "bg-[#BE185D]", // deep magenta
  "bg-[#0F766E]", // deep teal
  "bg-[#B45309]", // burnt orange
  "bg-[#4338CA]", // indigo
  "bg-[#15803D]", // forest green
  "bg-[#9F1239]", // burgundy
  "bg-[#0369A1]", // ocean blue
  "bg-[#6D28D9]", // grape
];

const demos: DemoInfo[] = [
  {
    path: "/hand-pose",
    name: "Hand Pose Detection",
    description: "MediaPipe hand landmark detection",
    status: "todo",
    color: cardColors[0],
  },
  {
    path: "/solfege-classifier",
    name: "Solfege Classifier",
    description: "Classify hand signs into Do-Re-Mi-Fa-Sol-La-Ti",
    status: "todo",
    color: cardColors[1],
  },
  {
    path: "/tone-synthesis",
    name: "Tone Synthesis",
    description: "Web Audio with ADSR envelopes",
    status: "todo",
    color: cardColors[2],
  },
  {
    path: "/pitch-detection",
    name: "Pitch Detection",
    description: "ml5.js CREPE voice pitch detection",
    status: "todo",
    color: cardColors[3],
  },
  {
    path: "/generative-visuals",
    name: "Generative Visuals",
    description: "p5.js canvas responding to note events",
    status: "todo",
    color: cardColors[4],
  },
  {
    path: "/solfege-hands",
    name: "Solfege Hands",
    description: "Combined: hands + voice + synth + visuals",
    status: "todo",
    color: cardColors[5],
  },
  {
    path: "/voice-control",
    name: "Voice Control",
    description: "ElevenLabs Conversational AI controlling p5",
    status: "todo",
    color: cardColors[6],
  },
  {
    path: "/spectrum-art",
    name: "Spectrum Art",
    description: "FFT frequency visualization",
    status: "todo",
    color: cardColors[7],
  },
];

function Home() {
  return (
    <div>
      <h1 className="mb-2">Audio Experiments</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">
        Exploring the intersection of art, AI, and audio.
      </p>
      <div className="flex flex-wrap gap-4">
        {demos.map((demo) => (
          <Link
            key={demo.path}
            to={demo.path}
            className={`${demo.color} text-stone-50 flex flex-col justify-between w-48 aspect-square p-4 rounded-xl no-underline transition-transform hover:scale-105 hover:shadow-lg`}
          >
            <h3 className="m-0 text-lg font-bold">{demo.name}</h3>
            <p className="m-0 text-sm opacity-90 flex-1 flex items-center">
              {demo.description}
            </p>
            <span className="inline-block px-2 py-1 bg-stone-50/20 rounded text-xs uppercase font-medium">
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
    <div className="min-h-screen flex flex-col">
      <nav className="p-4 border-b border-stone-200 dark:border-stone-700 bg-stone-100 dark:bg-stone-800">
        <Link
          to="/"
          className="text-xl font-semibold text-gray-900 dark:text-white no-underline hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          Audio Experiments
        </Link>
      </nav>
      <main className="flex-1 p-6 max-w-6xl mx-auto w-full">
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
