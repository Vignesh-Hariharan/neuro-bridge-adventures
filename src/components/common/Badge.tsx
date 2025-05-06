
interface BadgeProps {
  label: string;
  color?: "purple" | "blue" | "green" | "yellow" | "pink" | "gray";
  icon?: React.ReactNode;
  className?: string;
}

const Badge = ({ 
  label, 
  color = "purple", 
  icon,
  className = "" 
}: BadgeProps) => {
  const colorClasses = {
    purple: "bg-lavender text-primarypurple",
    blue: "bg-skyblue text-blue-700",
    green: "bg-mint text-green-700",
    yellow: "bg-softyellow text-yellow-700",
    pink: "bg-softpink text-red-700",
    gray: "bg-gray-100 text-gray-700",
  };
  
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${colorClasses[color]} ${className}`}>
      {icon && <span className="mr-1">{icon}</span>}
      {label}
    </span>
  );
};

export default Badge;
