
import { Award as Briefcase } from "lucide-react";
import { Award } from "lucide-react";
import { Banknote } from "lucide-react";

interface AchievementBadgeProps {
  title: string;
  icon: React.ReactNode;
  unlocked: boolean;
  description?: string;
  progress?: number;
  total?: number;
}

const AchievementBadge = ({ 
  title, 
  icon, 
  unlocked, 
  description,
  progress,
  total
}: AchievementBadgeProps) => {
  return (
    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-lavender/50">
      <div className={`w-14 h-14 rounded-full flex items-center justify-center ${
        unlocked ? 'bg-primarypurple' : 'bg-gray-200'
      }`}>
        <div className={unlocked ? 'text-white' : 'text-gray-400'}>
          {icon}
        </div>
      </div>
      
      <div className="flex-1">
        <h4 className="font-medium">{title}</h4>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        {(progress !== undefined && total !== undefined) && (
          <div className="text-xs text-gray-500 mt-1">
            {progress} / {total} completed
          </div>
        )}
      </div>
      
      {unlocked && (
        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 3L4.5 8.5L2 6" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}
    </div>
  );
};

export default AchievementBadge;
