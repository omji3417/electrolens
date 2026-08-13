import './LoadingAnimation.css';

const MESSAGES = [
  'Analyzing the circuit...',
  'Preparing visual explanation...',
  'Tracing the current path...',
];

export default function LoadingAnimation({ message }) {
  const text = message || MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
  return (
    <div className="loading-screen">
      <div className="loading-bolts">
        <span>⚡</span>
        <span>⚡</span>
        <span>⚡</span>
      </div>
      <svg className="loading-trace" viewBox="0 0 240 40" width="240" height="40">
        <path d="M0 20 H70 L85 5 L100 35 L115 5 L130 35 L145 20 H240" fill="none" stroke="url(#lg)" strokeWidth="2" />
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4dd8ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#4dd8ff" stopOpacity="1" />
            <stop offset="100%" stopColor="#4dd8ff" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      <p className="loading-text">{text}</p>
    </div>
  );
}
