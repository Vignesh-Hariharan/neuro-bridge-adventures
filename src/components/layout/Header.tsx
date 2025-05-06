
import { Bell, MessageCircle, Search, Settings, User } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Header = () => {
  const [searchVisible, setSearchVisible] = useState(false);
  
  return (
    <header className="bg-white border-b border-lavender/50 py-4 px-6 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primarypurple text-white rounded-lg flex items-center justify-center font-bold text-xl">
            NB
          </div>
          <span className="font-bold text-xl text-primarypurple hidden sm:inline">NeuroBridge</span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {searchVisible ? (
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search..."
              className="nb-input pr-10"
              autoFocus
              onBlur={() => setSearchVisible(false)}
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
          </div>
        ) : (
          <Button 
            variant="ghost" 
            size="icon" 
            className="hidden md:flex" 
            onClick={() => setSearchVisible(true)}
          >
            <Search size={20} />
          </Button>
        )}
        
        <Button variant="ghost" size="icon">
          <Bell size={20} />
        </Button>
        
        <Button variant="ghost" size="icon">
          <MessageCircle size={20} />
        </Button>
        
        <Button variant="ghost" size="icon">
          <Settings size={20} />
        </Button>
        
        <Link to="/dashboard">
          <div className="w-9 h-9 bg-lavender rounded-full flex items-center justify-center">
            <User size={18} />
          </div>
        </Link>
      </div>
    </header>
  );
};

export default Header;
