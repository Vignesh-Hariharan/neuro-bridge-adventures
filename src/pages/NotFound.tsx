
import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center p-8 max-w-md">
        <div className="w-24 h-24 bg-lavender rounded-full mx-auto flex items-center justify-center mb-6">
          <span className="text-4xl font-bold text-primarypurple">404</span>
        </div>
        <h1 className="text-3xl font-bold mb-4">Page Not Found</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Oops! It seems the page you're looking for doesn't exist in the NeuroBridge world.
        </p>
        <Link to="/" className="nb-button-primary inline-flex">
          <Home size={20} className="mr-2" />
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
