# Solfege Hands - Design Specification

An experiment combining hand gesture recognition, audio synthesis, and generative visuals.

## Vision

Hold up your hand in front of a camera and make Kodály/Curwen solfege hand signs. The app recognizes the gesture, plays the corresponding musical note with a pleasant tone, and generates real-time visuals on canvas.

**Core Flow:**

```
Camera → Hand Detection → Sign Classification → Note → Audio Synthesis
                                                   ↓
                                            Generative Visuals
```

**Extensions:**

- Sing a note → pitch detection adds to the visuals (not sound)
- Two hands → two simultaneous notes
- Hands + voice → three-note chords/counterpoint

---

## Solfege Hand Signs Reference

The Kodály method uses these hand signs for the major scale:

| Solfege | Note | Hand Sign Description                      |
| ------- | ---- | ------------------------------------------ |
| Do      | C    | Closed fist                                |
| Re      | D    | Hand flat, angled upward ~45°              |
| Mi      | E    | Hand flat, palm down                       |
| Fa      | F    | Thumb down, fingers together pointing down |
| Sol     | G    | Hand flat, palm facing body                |
| La      | A    | Hand relaxed, fingers curled down          |
| Ti      | B    | Pointing finger up, other fingers closed   |

**Visual reference:** [Kodály Hand Signs](https://en.wikipedia.org/wiki/Kod%C3%A1ly_method#Hand_signs)

---

## Building Block PoCs

### PoC A: Hand Pose Detection

**Goal:** Get MediaPipe Hands working with webcam, display landmarks.

**Tech:** MediaPipe Hands (via @mediapipe/hands or @mediapipe/tasks-vision)

**Output:** 21 landmark points per hand with x, y, z coordinates

**Implementation notes:**

- Use webcam via getUserMedia
- Draw video on canvas
- Overlay hand landmarks on video
- Export landmark data structure for classification

**Key landmarks:**

- Wrist (0)
- Thumb: CMC(1), MCP(2), IP(3), TIP(4)
- Index: MCP(5), PIP(6), DIP(7), TIP(8)
- Middle: MCP(9), PIP(10), DIP(11), TIP(12)
- Ring: MCP(13), PIP(14), DIP(15), TIP(16)
- Pinky: MCP(17), PIP(18), DIP(19), TIP(20)

---

### PoC B: Solfege Sign Classification

**Goal:** Given hand landmarks, classify into Do/Re/Mi/Fa/Sol/La/Ti.

**Approach options:**

1. **Geometric rules** - Calculate angles, finger positions, hand orientation
2. **ML model** - Train classifier on collected gesture data

**Starting with geometric rules:**

```typescript
interface HandPose {
  landmarks: Array<{ x: number; y: number; z: number }>;
}

type SolfegeNote = "Do" | "Re" | "Mi" | "Fa" | "Sol" | "La" | "Ti" | null;

function classifySolfege(pose: HandPose): SolfegeNote {
  // Analyze landmark positions to determine gesture
  // Check finger curl, thumb position, hand orientation
}
```

**Classification features to analyze:**

- Finger extension (tip y vs MCP y)
- Thumb position relative to palm
- Hand rotation (palm facing camera vs away)
- Overall hand shape (fist vs flat vs pointing)

---

### PoC C: Musical Tone Synthesis

**Goal:** Play musical notes that sound pleasant, not harsh sine waves.

**Tech:** Web Audio API

**Implementation:**

```typescript
interface ToneSynthesizer {
  playNote(frequency: number, duration?: number): void;
  stopNote(): void;
}
```

**Key components:**

- Oscillator with richer waveform (triangle, sawtooth + filter)
- ADSR envelope for smooth attack/decay/sustain/release
- Optional: Multiple oscillators for richer sound

**Note frequencies (C major, middle octave):**
| Note | Frequency (Hz) |
|------|----------------|
| Do (C4) | 261.63 |
| Re (D4) | 293.66 |
| Mi (E4) | 329.63 |
| Fa (F4) | 349.23 |
| Sol (G4) | 392.00 |
| La (A4) | 440.00 |
| Ti (B4) | 493.88 |

**ADSR envelope:**

- Attack: 0.05s (quick but not instant)
- Decay: 0.1s
- Sustain: 0.7 (level)
- Release: 0.3s

---

### PoC D: Pitch Detection from Voice

**Goal:** Detect pitch from microphone input in real-time.

**Tech:** ml5.js with CREPE model

**Implementation:**

```typescript
interface PitchDetector {
  start(): Promise<void>;
  stop(): void;
  onPitch(callback: (frequency: number | null) => void): void;
}
```

**Output:** Detected frequency in Hz, map to nearest note

**Considerations:**

- Runs alongside hand detection without conflicts
- May need to handle mic permissions carefully
- Frequency → note name mapping function needed

---

### PoC E: Generative Visuals

**Goal:** p5.js canvas that responds to note events.

**Tech:** p5.js in instance mode

**Visual concepts:**

- Color mapped to pitch (Do=red spectrum → Ti=violet spectrum)
- Particle systems triggered by note onsets
- Shapes/patterns that evolve while note sustains
- Visual decay on note release

**Interface:**

```typescript
interface VisualEngine {
  onNoteStart(note: SolfegeNote, source: "hand" | "voice"): void;
  onNoteEnd(note: SolfegeNote, source: "hand" | "voice"): void;
  update(): void;
  draw(): void;
}
```

**Design principles:**

- Distinct visual language for hand vs voice input
- Harmonious blending when multiple notes play
- Organic, musical feel (not harsh geometric)

---

## Integration: Solfege Hands Combined

### Data Flow

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Camera    │────▶│ Hand Detect  │────▶│  Classify   │
└─────────────┘     └──────────────┘     └──────┬──────┘
                                                │
                                                ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│ Microphone  │────▶│ Pitch Detect │────▶│  Note Map   │
└─────────────┘     └──────────────┘     └──────┬──────┘
                                                │
                    ┌───────────────────────────┴───────┐
                    │         Note Events               │
                    │   { note, source, action }        │
                    └───────────────┬───────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    ▼                               ▼
            ┌─────────────┐                 ┌─────────────┐
            │   Synth     │                 │   Visuals   │
            │ (hand only) │                 │ (both)      │
            └─────────────┘                 └─────────────┘
```

### State Management

```typescript
interface AppState {
  handNotes: SolfegeNote[]; // Currently detected hand signs (max 2)
  voiceNote: SolfegeNote | null; // Currently detected voice pitch
  isPlaying: boolean;
}
```

### UI Layout

```
┌─────────────────────────────────────────────┐
│  ┌─────────────┐     ┌───────────────────┐  │
│  │             │     │                   │  │
│  │   Camera    │     │    Generative     │  │
│  │   Feed +    │     │    Visuals        │  │
│  │  Landmarks  │     │                   │  │
│  │             │     │                   │  │
│  └─────────────┘     └───────────────────┘  │
│                                             │
│  Current: Do (hand) + Mi (voice)            │
│  [Enable Mic] [Settings]                    │
└─────────────────────────────────────────────┘
```

---

## Tech Stack

| Component       | Technology            |
| --------------- | --------------------- |
| Build           | Vite + TypeScript     |
| UI              | React                 |
| Creative coding | p5.js (instance mode) |
| Hand tracking   | MediaPipe Hands       |
| Audio synthesis | Web Audio API         |
| Pitch detection | ml5.js CREPE          |

---

## Future Extensions

- **Chromatics:** Add sharp/flat gestures (hand tilt modifier?)
- **Recording:** Capture performances
- **Octave control:** Gesture to shift octave up/down
- **Multiple users:** WebRTC for collaborative performance
- **MIDI output:** Send to external synths
