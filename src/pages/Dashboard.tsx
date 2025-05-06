
import { BookOpen, Award, ChartBar, Settings, Calendar, ArrowRight, Star, Briefcase, Banknote } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Avatar from "@/components/common/Avatar";
import ProgressBar from "@/components/common/ProgressBar";
import Badge from "@/components/common/Badge";
import AchievementBadge from "@/components/common/AchievementBadge";

const Dashboard = () => {
  // Mock student data
  const studentData = {
    name: "Alex Johnson",
    points: 750,
    level: 5,
    joinDate: "3 weeks ago",
    streak: 7,
    interests: ["Music", "Art", "Coding"],
    recentActivity: [
      { game: "Café Conversations", date: "Today", score: 85 },
      { game: "Interview Quest", date: "Yesterday", score: 70 },
      { game: "Budget Buddies", date: "3 days ago", score: 60 }
    ],
    achievements: [
      { 
        id: "social_butterfly", 
        title: "Social Butterfly", 
        description: "Complete 5 social interaction scenarios with 80% or higher",
        unlocked: true,
        icon: <Award size={24} />
      },
      { 
        id: "job_ready", 
        title: "Job Ready", 
        description: "Complete your first interview with a passing score",
        unlocked: true,
        icon: <Briefcase size={24} />
      },
      { 
        id: "money_manager", 
        title: "Money Manager", 
        description: "Successfully balance a budget for one week",
        unlocked: false,
        progress: 2,
        total: 7,
        icon: <Banknote size={24} />
      }
    ],
    recommendedGames: [
      "Grocery Grab", "Calm Quest"
    ],
    skillLevels: [
      { skill: "Social Skills", level: 70 },
      { skill: "Career Readiness", level: 55 },
      { skill: "Financial Literacy", level: 30 },
      { skill: "Daily Living", level: 45 },
      { skill: "Emotional Regulation", level: 60 }
    ],
    weeklyGoals: [
      { description: "Complete 2 social scenarios", progress: 2, target: 2, completed: true },
      { description: "Practice interview questions", progress: 1, target: 3, completed: false },
      { description: "Learn about budgeting", progress: 0, target: 1, completed: false }
    ],
    nextMilestone: {
      title: "Conversation Master",
      points: 1000,
      currentPoints: 750
    }
  };
  
  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        {/* Header with student info */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
            <Avatar name={studentData.name} size="lg" className="animate-pulse-gentle" />
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-2xl font-bold mb-1">{studentData.name}</h1>
              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                <Badge label={`Level ${studentData.level}`} color="purple" />
                <Badge label={`${studentData.points} Points`} color="blue" />
                <Badge label={`${studentData.streak} Day Streak`} color="green" />
                <Badge label={`Joined ${studentData.joinDate}`} color="gray" />
              </div>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {studentData.interests.map(interest => (
                  <span key={interest} className="inline-block bg-lavender/50 px-3 py-1 rounded-full text-xs font-medium text-primarypurple">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Link to="/games">
                <button className="nb-button-primary">
                  Play Games
                </button>
              </Link>
              <Link to="/settings">
                <button className="nb-button-outline">
                  <Settings size={16} />
                  Settings
                </button>
              </Link>
            </div>
          </div>
          
          {/* Next milestone */}
          <div className="mt-6 pt-6 border-t border-lavender/50">
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium">Next Milestone: {studentData.nextMilestone.title}</span>
              <span className="text-sm text-muted-foreground">{studentData.nextMilestone.currentPoints} / {studentData.nextMilestone.points} points</span>
            </div>
            <ProgressBar 
              value={studentData.nextMilestone.currentPoints} 
              max={studentData.nextMilestone.points} 
              color="primary"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="space-y-6 lg:col-span-2">
            {/* Skill levels */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-lg flex items-center">
                  <ChartBar size={18} className="mr-2 text-primarypurple" />
                  Your Skills
                </h2>
              </div>
              <div className="space-y-4">
                {studentData.skillLevels.map(skill => (
                  <div key={skill.skill}>
                    <div className="flex justify-between items-center mb-1">
                      <span>{skill.skill}</span>
                      <span className="font-medium">{skill.level}%</span>
                    </div>
                    <ProgressBar 
                      value={skill.level} 
                      max={100} 
                      color={skill.skill === "Social Skills" ? "primary" : skill.skill === "Emotional Regulation" ? "blue" : "green"}
                    />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Recent activity */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-lg flex items-center">
                  <Calendar size={18} className="mr-2 text-primarypurple" />
                  Recent Activity
                </h2>
                <Link to="/activity" className="text-sm text-primarypurple flex items-center">
                  View All <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
              <div className="space-y-4">
                {studentData.recentActivity.map((activity, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-lavender/10 rounded-lg">
                    <div>
                      <p className="font-medium">{activity.game}</p>
                      <p className="text-sm text-muted-foreground">{activity.date}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-white text-sm font-medium ${
                      activity.score >= 80 ? 'bg-green-500' : 
                      activity.score >= 60 ? 'bg-yellow-500' : 'bg-red-400'
                    }`}>
                      {activity.score}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Achievements */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-lg flex items-center">
                  <Award size={18} className="mr-2 text-primarypurple" />
                  Achievements
                </h2>
                <Link to="/achievements" className="text-sm text-primarypurple flex items-center">
                  View All <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
              <div className="space-y-4">
                {studentData.achievements.map(achievement => (
                  <AchievementBadge 
                    key={achievement.id}
                    title={achievement.title}
                    description={achievement.description}
                    icon={achievement.icon}
                    unlocked={achievement.unlocked}
                    progress={achievement.progress}
                    total={achievement.total}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Right column */}
          <div className="space-y-6">
            {/* Weekly goals */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-lg flex items-center">
                  <Star size={18} className="mr-2 text-primarypurple" />
                  Weekly Goals
                </h2>
              </div>
              <div className="space-y-4">
                {studentData.weeklyGoals.map((goal, index) => (
                  <div key={index} className={`p-3 rounded-lg border ${
                    goal.completed ? 'border-green-200 bg-green-50' : 'border-lavender/50'
                  }`}>
                    <p className="font-medium mb-2">{goal.description}</p>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>{goal.progress}/{goal.target}</span>
                    </div>
                    <ProgressBar 
                      value={goal.progress} 
                      max={goal.target} 
                      color={goal.completed ? "green" : "primary"} 
                    />
                    {goal.completed && (
                      <div className="flex items-center gap-1 text-green-600 mt-2 text-sm">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M11.6667 3.5L5.25 9.91667L2.33334 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Completed
                      </div>
                    )}
                  </div>
                ))}
                <div className="text-center">
                  <button className="text-sm text-primarypurple font-medium">
                    + Add New Goal
                  </button>
                </div>
              </div>
            </div>
            
            {/* Recommended games */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-lg flex items-center">
                  <BookOpen size={18} className="mr-2 text-primarypurple" />
                  Recommended for You
                </h2>
              </div>
              <div className="space-y-3">
                {studentData.recommendedGames.map((game, index) => (
                  <Link 
                    key={index} 
                    to={`/games/${game.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block p-4 rounded-lg border border-lavender/50 hover:border-primarypurple hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{game}</span>
                      <ArrowRight size={16} className="text-primarypurple" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Support section */}
            <div className="bg-gradient-to-r from-lavender to-skyblue/40 rounded-xl p-6">
              <h3 className="font-bold mb-2">Need Help?</h3>
              <p className="text-sm mb-4">
                Our support team is always ready to assist you with any questions.
              </p>
              <Link to="/support">
                <button className="nb-button-primary w-full">Contact Support</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
