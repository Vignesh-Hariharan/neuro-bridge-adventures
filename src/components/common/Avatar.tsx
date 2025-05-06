
import { User } from "lucide-react";

interface AvatarProps {
  src?: string;
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const Avatar = ({ 
  src, 
  name, 
  size = "md", 
  className = "" 
}: AvatarProps) => {
  // Size classes
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-12 h-12 text-sm",
    lg: "w-16 h-16 text-lg"
  };
  
  // Get initials from name
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  return (
    <div className={`relative rounded-full overflow-hidden flex items-center justify-center bg-lavender text-primarypurple ${sizeClasses[size]} ${className}`}>
      {src ? (
        <img 
          src={src} 
          alt={name} 
          className="w-full h-full object-cover"
        />
      ) : (
        <>
          {name ? (
            <span className="font-bold">{getInitials(name)}</span>
          ) : (
            <User size={size === "lg" ? 24 : size === "md" ? 18 : 14} />
          )}
        </>
      )}
    </div>
  );
};

export default Avatar;
