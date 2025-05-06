
import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import GameCard, { GameData } from "@/components/common/GameCard";
import Badge from "@/components/common/Badge";

const Games = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const categories = [
    "All",
    "Social Skills",
    "Career Prep",
    "Financial Literacy",
    "Daily Living",
    "Emotional Regulation"
  ];
  
  const gameData: GameData[] = [
    {
      id: "cafe-conversations",
      title: "Café Conversations",
      description: "Practice social interactions in a friendly café environment. Learn to navigate conversations with comfort and confidence.",
      image: "https://placehold.co/800x400/FDE1D3/ffffff?text=Café+Conversations",
      category: "Social Skills",
      progress: 75,
      difficulty: "easy",
      achievements: 3,
      totalAchievements: 5
    },
    {
      id: "interview-quest",
      title: "Interview Quest",
      description: "Prepare for job interviews with guided practice. Build confidence and learn how to present yourself professionally.",
      image: "https://placehold.co/800x400/D3E4FD/ffffff?text=Interview+Quest",
      category: "Career Prep",
      progress: 40,
      difficulty: "medium",
      achievements: 1,
      totalAchievements: 4
    },
    {
      id: "budget-buddies",
      title: "Budget Buddies",
      description: "Learn to manage your money with a fun virtual pet that responds to your financial decisions.",
      image: "https://placehold.co/800x400/F2FCE2/ffffff?text=Budget+Buddies",
      category: "Financial Literacy",
      progress: 10,
      difficulty: "medium",
      achievements: 0,
      totalAchievements: 5
    },
    {
      id: "grocery-grab",
      title: "Grocery Grab",
      description: "Practice shopping skills, making choices, and budgeting in a virtual grocery store.",
      image: "https://placehold.co/800x400/FEF7CD/ffffff?text=Grocery+Grab",
      category: "Daily Living",
      progress: 0,
      difficulty: "easy",
      achievements: 0,
      totalAchievements: 3
    },
    {
      id: "calm-quest",
      title: "Calm Quest",
      description: "Develop emotional regulation techniques in a peaceful virtual environment.",
      image: "https://placehold.co/800x400/E5DEFF/ffffff?text=Calm+Quest",
      category: "Emotional Regulation",
      progress: 0,
      difficulty: "easy",
      achievements: 0,
      totalAchievements: 4
    },
    {
      id: "team-project",
      title: "Team Project",
      description: "Learn to collaborate with others on team projects with varied roles and responsibilities.",
      image: "https://placehold.co/800x400/FFDEE2/ffffff?text=Team+Project",
      category: "Career Prep",
      progress: 0,
      difficulty: "hard",
      achievements: 0,
      totalAchievements: 6
    },
  ];
  
  const filteredGames = gameData.filter((game) => {
    // Filter by search query
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        game.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by category
    const matchesCategory = selectedCategory === "All" || !selectedCategory || 
                          game.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  const featuredGames = gameData.slice(0, 2);
  
  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Learning Games</h1>
        
        {/* Featured section */}
        <section className="mb-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Featured Games</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredGames.map((game) => (
              <div key={game.id} className="relative">
                <GameCard game={game} />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-primarypurple text-white">
                  Featured
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Filters section */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="nb-input w-full pl-10"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
            </div>
            
            <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category === "All" ? null : category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                    (category === "All" && !selectedCategory) || category === selectedCategory
                      ? "bg-primarypurple text-white"
                      : "bg-lavender/50 text-primarypurple hover:bg-lavender"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>
        
        {/* Games grid */}
        <section className="mb-10">
          {filteredGames.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGames.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">No games found matching your filters.</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedCategory(null); }}
                className="nb-button-outline"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
        
        {/* Coming soon section */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-6">Coming Soon</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="nb-card opacity-70">
                <div className="h-40 bg-gray-200 rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-gray-400 font-medium">Coming Soon</span>
                </div>
                <div className="h-6 w-3/4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Request section */}
        <section className="bg-lavender/30 rounded-2xl p-6 text-center mb-6">
          <h3 className="font-bold text-lg mb-2">Have an idea for a learning game?</h3>
          <p className="text-muted-foreground mb-4">We're always looking to add new games that help build practical skills.</p>
          <Link to="/support">
            <button className="nb-button-primary">
              Suggest a Game
              <ArrowRight size={16} />
            </button>
          </Link>
        </section>
      </div>
    </Layout>
  );
};

export default Games;
