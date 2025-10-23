import { ProgressBarProps } from "../../../lib/types";

export function ProgressBar({ value, max = 10, color }: ProgressBarProps) {
  const percentage = (value / max) * 100;
  
  const getColor = () => {
    if (color) return color;
    if (percentage === 100) return 'bg-green-500';
    if (percentage >= 50) return 'bg-yellow-500';
    if (percentage < 50) return 'bg-red-500';
    return 'bg-red-500';
  };

  return (
    <div className="progress-bar-container">
      <div className="progress-bar-header">
        <span className="progress-bar-label">Progress</span>
        <span className="progress-bar-value">
          {value}/{max}
        </span>
      </div>
      <div className="progress-bar-track">
        <div
          className={`progress-bar-fill ${getColor()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}