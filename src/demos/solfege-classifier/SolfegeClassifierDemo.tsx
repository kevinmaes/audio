export function SolfegeClassifierDemo() {
  return (
    <div className="demo">
      <h2>Solfege Sign Classifier</h2>
      <p>Classify hand signs into Do-Re-Mi-Fa-Sol-La-Ti - coming soon.</p>
      <div className="demo-placeholder">
        <p>This demo will:</p>
        <ul>
          <li>Use hand landmarks from MediaPipe</li>
          <li>Analyze finger positions and hand orientation</li>
          <li>Classify into 7 solfege signs</li>
          <li>Display detected sign in real-time</li>
        </ul>
      </div>
    </div>
  );
}
