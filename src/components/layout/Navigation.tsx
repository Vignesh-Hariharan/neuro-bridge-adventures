
import { BookOpen, Home, Smile, Trophy, Users } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: BookOpen, label: "Games", path: "/games" },
    { icon: Trophy, label: "Awards", path: "/awards" },
    { icon: Smile, label: "Support", path: "/support" },
    { icon: Users, label: "Community", path: "/community" },
  ];
  
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-lavender/50 md:relative md:border-t-0 md:border-r md:w-64 md:h-screen">
      <div className="flex justify-around md:flex-col md:justify-start md:pt-6 md:gap-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.label} 
              to={item.path}
              className={`flex items-center gap-3 py-3 px-4 md:px-6 md:rounded-r-full transition-all ${
                isActive 
                  ? "text-primarypurple md:bg-lavender/50" 
                  : "text-gray-500 hover:text-primarypurple/80"
              }`}
            >
              <item.icon size={20} />
              <span className="hidden md:block font-medium">{item.label}</span>
              {isActive && (
                <div className="md:hidden absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primarypurple rounded-full"></div>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;
