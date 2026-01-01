export function HandPoseDemo() {
  return (
    <div className="demo">
      <h2>Hand Pose Detection</h2>
      <p>MediaPipe hand landmark detection - coming soon.</p>
      <div className="demo-placeholder">
        <p>This demo will:</p>
        <ul>
          <li>Access webcam via getUserMedia</li>
          <li>Run MediaPipe Hands for landmark detection</li>
          <li>Display 21 landmark points per hand</li>
          <li>Overlay landmarks on video feed</li>
        </ul>
      </div>
    </div>
  );
}
