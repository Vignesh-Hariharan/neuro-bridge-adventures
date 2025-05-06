
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronLeft, Trophy, Star } from "lucide-react";
import Layout from "@/components/layout/Layout";
import CafeConversations from "@/components/games/CafeConversations";
import InterviewQuest from "@/components/games/InterviewQuest";

const GameDetail = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  // Render the appropriate game component based on gameId
  const renderGameComponent = () => {
    switch (gameId) {
      case 'cafe-conversations':
        return <CafeConversations />;
      case 'interview-quest':
        return <InterviewQuest />;
      default:
        return (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-lavender/50 rounded-full mx-auto flex items-center justify-center mb-4">
              <Trophy size={24} className="text-primarypurple" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Game Coming Soon</h2>
            <p className="text-muted-foreground mb-6">
              This game is still in development. Check back soon!
            </p>
            <Link to="/games">
              <button className="nb-button-primary">
                Browse Other Games
              </button>
            </Link>
          </div>
        );
    }
  };
  
  return (
    <Layout>
      <div className="mb-6">
        <Link to="/games" className="flex items-center text-primarypurple mb-6">
          <ChevronLeft size={20} className="mr-1" />
          <span>Back to Games</span>
        </Link>
        
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-primarypurple/30 border-t-primarypurple rounded-full animate-spin mb-4"></div>
            <p className="text-lg font-medium">Loading game...</p>
          </div>
        ) : (
          renderGameComponent()
        )}
      </div>
    </Layout>
  );
};

export default GameDetail;
