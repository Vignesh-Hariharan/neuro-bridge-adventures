
interface ProgressBarProps {
  value: number;
  max: number;
  className?: string;
  showPercentage?: boolean;
  color?: "primary" | "green" | "yellow" | "blue";
}

const ProgressBar = ({ 
  value, 
  max, 
  className = "", 
  showPercentage = false,
  color = "primary" 
}: ProgressBarProps) => {
  const percentage = Math.round((value / max) * 100);
  
  const colorClasses = {
    primary: "bg-primarypurple",
    green: "bg-mint",
    yellow: "bg-softyellow",
    blue: "bg-skyblue"
  };
  
  return (
    <div className={`w-full bg-gray-100 rounded-full h-2.5 ${className}`}>
      <div 
        className={`${colorClasses[color]} h-2.5 rounded-full transition-all duration-500`} 
        style={{ width: `${percentage}%` }}
      ></div>
      {showPercentage && (
        <span className="text-xs text-gray-500 mt-1 block">{percentage}%</span>
      )}
    </div>
  );
};

export default ProgressBar;
