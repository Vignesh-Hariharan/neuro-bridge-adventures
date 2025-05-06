
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, BookOpen, MessageCircle, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const Index = () => {
  const features = [
    {
      icon: <BookOpen className="text-primarypurple" size={24} />,
      title: "Personalized Learning",
      description: "Adaptive content tailored to your unique learning style and preferences."
    },
    {
      icon: <Briefcase className="text-primarypurple" size={24} />,
      title: "Career Skills",
      description: "Develop essential job interview, workplace communication, and professional skills."
    },
    {
      icon: <MessageCircle className="text-primarypurple" size={24} />,
      title: "Social Navigation",
      description: "Practice social interactions in safe, supportive simulated scenarios."
    },
    {
      icon: <Trophy className="text-primarypurple" size={24} />,
      title: "Gamified Progress",
      description: "Earn rewards and track your journey through fun achievements and badges."
    },
    {
      icon: <Users className="text-primarypurple" size={24} />,
      title: "Supportive Community",
      description: "Connect with peers and mentors in a welcoming environment."
    }
  ];

  return (
    <Layout hideNavigation>
      <div className="relative">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-lavender via-white to-skyblue/20 py-12 md:py-24 px-4 rounded-3xl mb-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primarypurple to-blue-500">
                Learning Adventures for Every Mind
              </h1>
              <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
                NeuroBridge helps neurodiverse students build practical life and career skills through engaging, personalized games.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/games">
                  <Button className="nb-button-primary text-lg px-8 py-6">
                    Start Playing
                    <ArrowRight className="ml-2" />
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button className="nb-button-outline text-lg px-8 py-6">
                    View Dashboard
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-full h-[300px] md:h-[400px] bg-white/50 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg relative">
                {/* This would be a screenshot or illustration of the app */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-lg font-medium text-gray-500">Platform Preview</p>
                    <p className="text-sm text-gray-400">Illustration of NeuroBridge games and activities</p>
                  </div>
                </div>
              </div>
              
              {/* Floating elements for visual interest */}
              <div className="absolute -top-6 right-12 w-16 h-16 bg-peach rounded-full animate-float"></div>
              <div className="absolute bottom-12 left-8 w-12 h-12 bg-mint rounded-full animate-pulse-gentle"></div>
              <div className="absolute top-20 left-14 w-20 h-20 bg-softyellow rounded-full opacity-60 animate-spin-slow"></div>
            </div>
          </div>
        </section>
        
        {/* Features Section */}
        <section className="py-12 mb-12">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">How NeuroBridge Helps You Learn</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="nb-card hover:border-primarypurple/30 hover:-translate-y-1">
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Featured Games */}
        <section className="py-12 bg-lavender/30 rounded-3xl mb-12">
          <div className="max-w-5xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Featured Games</h2>
              <Link to="/games" className="text-primarypurple flex items-center">
                View All <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Café Conversations */}
              <Link to="/games/cafe-conversations" className="game-card hover:border-primarypurple/30">
                <div className="h-48 bg-peach rounded-xl mb-4 flex items-center justify-center">
                  <MessageCircle size={48} className="text-primarypurple opacity-50" />
                </div>
                <h3 className="text-xl font-bold mb-2">Café Conversations</h3>
                <p className="text-muted-foreground mb-4">
                  Practice social interactions in a friendly café setting. Learn conversation skills and build confidence.
                </p>
                <div className="flex items-center text-sm text-primarypurple">
                  <span className="font-medium">Play Now</span>
                  <ArrowRight size={14} className="ml-1" />
                </div>
              </Link>
              
              {/* Interview Quest */}
              <Link to="/games/interview-quest" className="game-card hover:border-primarypurple/30">
                <div className="h-48 bg-skyblue rounded-xl mb-4 flex items-center justify-center">
                  <Briefcase size={48} className="text-primarypurple opacity-50" />
                </div>
                <h3 className="text-xl font-bold mb-2">Interview Quest</h3>
                <p className="text-muted-foreground mb-4">
                  Prepare for job interviews with interactive practice sessions. Learn to answer questions confidently.
                </p>
                <div className="flex items-center text-sm text-primarypurple">
                  <span className="font-medium">Play Now</span>
                  <ArrowRight size={14} className="ml-1" />
                </div>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Learning Adventure?</h2>
            <p className="text-xl mb-8 text-muted-foreground">
              Join NeuroBridge today and discover a new way to learn practical skills while having fun.
            </p>
            <Link to="/games">
              <Button className="nb-button-primary text-lg">
                Get Started Now
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;
