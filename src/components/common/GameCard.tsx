
import { Trophy } from "lucide-react";
import { Link } from "react-router-dom";
import ProgressBar from "./ProgressBar";

export interface GameData {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  progress?: number;
  difficulty: "easy" | "medium" | "hard";
  achievements?: number;
  totalAchievements?: number;
}

interface GameCardProps {
  game: GameData;
}

const GameCard = ({ game }: GameCardProps) => {
  const difficultyColors = {
    easy: "bg-mint text-green-800",
    medium: "bg-softyellow text-yellow-800",
    hard: "bg-softpink text-red-800",
  };
  
  return (
    <Link to={`/games/${game.id}`} className="game-card block">
      <div className="relative h-40 rounded-xl overflow-hidden mb-3">
        <img 
          src={game.image} 
          alt={game.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-white/80 backdrop-blur-sm">
          {game.category}
        </div>
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium ${difficultyColors[game.difficulty]}`}>
          {game.difficulty.charAt(0).toUpperCase() + game.difficulty.slice(1)}
        </div>
      </div>
      <h3 className="font-bold text-lg mb-1">{game.title}</h3>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{game.description}</p>
      
      {game.progress !== undefined && (
        <div className="mt-auto">
          <div className="flex justify-between items-center text-sm mb-1">
            <span>Progress</span>
            <span className="font-medium">{game.progress}%</span>
          </div>
          <ProgressBar value={game.progress} max={100} className="mb-2" />
        </div>
      )}
      
      {game.achievements !== undefined && (
        <div className="flex items-center text-sm text-muted-foreground gap-1">
          <Trophy size={14} />
          <span>{game.achievements}/{game.totalAchievements} achievements</span>
        </div>
      )}
    </Link>
  );
};

export default GameCard;
