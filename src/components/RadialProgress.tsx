/** @jsxImportSource preact */
import { FunctionalComponent } from "preact";


interface RadialProgressProps {
  percentage: number;
  strokeWidth?: number;
}

export const RadialProgress: FunctionalComponent<RadialProgressProps> = ({ percentage, strokeWidth = 10 }) => {
  const radius = 50 - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="radial-progress-container">
      <svg width="140" height="140" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A78BFA" />
            <stop offset="100%" stopColor="#2DD4BF" />
          </linearGradient>
        </defs>
        <circle
          className="progress-track"
          cx={50}
          cy={50}
          r={radius}
          fill="transparent"
          strokeWidth={strokeWidth}
        />
        <circle
          className="progress-bar"
          cx={50}
          cy={50}
          r={radius}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          stroke="url(#progress-gradient)"
        />
      </svg>
      <div className="radial-progress-text">
        <span className="radial-progress-percentage">{percentage}%</span>
        <span className="radial-progress-label">Funded</span>
      </div>
    </div>
  );
};
