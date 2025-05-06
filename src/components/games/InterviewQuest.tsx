
import { useState } from "react";
import { Award, Briefcase, Lightbulb, Mic, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ProgressBar from "@/components/common/ProgressBar";
import Badge from "@/components/common/Badge";
import { toast } from "@/components/ui/use-toast";

// Types for our interview game
interface InterviewQuestion {
  id: string;
  question: string;
  category: "personal" | "technical" | "behavioral";
  tips: string;
  possibleAnswers: {
    id: string;
    text: string;
    points: number;
    feedback: string;
  }[];
}

// Sample interview questions
const interviewQuestions: InterviewQuestion[] = [
  {
    id: "q1",
    question: "Tell me a little about yourself.",
    category: "personal",
    tips: "Keep it brief and relevant. Share your name, interests, and maybe a fun fact.",
    possibleAnswers: [
      {
        id: "a1",
        text: "I'm [name] and I enjoy [hobby]. I've been interested in this job because [reason].",
        points: 10,
        feedback: "Excellent! You shared enough information and kept it relevant to the position."
      },
      {
        id: "a2",
        text: "Um... well... I like video games and hanging out with friends.",
        points: 5,
        feedback: "Good start with your interests, but try adding why you're interested in this job."
      },
      {
        id: "a3",
        text: "I don't know what to say. What do you want to know?",
        points: 2,
        feedback: "It's good to prepare a brief introduction before interviews. Practice a few key points about yourself."
      }
    ]
  },
  {
    id: "q2",
    question: "Why are you interested in this position?",
    category: "behavioral",
    tips: "Connect your skills and interests to the job requirements.",
    possibleAnswers: [
      {
        id: "a1",
        text: "I'm interested because the role aligns with my skills in [skill] and I enjoy [aspect of the job].",
        points: 10,
        feedback: "Great answer! You've shown how your skills match the job and expressed genuine interest."
      },
      {
        id: "a2",
        text: "The job sounds interesting and I think I'd be good at it.",
        points: 6,
        feedback: "You've shown interest, but try to be more specific about which skills you have that match the job."
      },
      {
        id: "a3",
        text: "I just need a job.",
        points: 2,
        feedback: "Honesty is good, but employers want to see enthusiasm for their specific position."
      }
    ]
  },
  {
    id: "q3",
    question: "How do you handle challenging situations?",
    category: "behavioral",
    tips: "Use the STAR method: Situation, Task, Action, Result.",
    possibleAnswers: [
      {
        id: "a1",
        text: "When I faced [specific challenge], I needed to [task]. I [action you took], and as a result, [positive outcome].",
        points: 10,
        feedback: "Excellent use of the STAR method with a concrete example!"
      },
      {
        id: "a2",
        text: "I try to stay calm and think of solutions.",
        points: 5,
        feedback: "Good approach, but adding a specific example would make your answer stronger."
      },
      {
        id: "a3",
        text: "I don't like challenges. They stress me out.",
        points: 2,
        feedback: "It's okay to find challenges stressful, but interviewers want to hear how you work through them."
      }
    ]
  }
];

const InterviewQuest = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [confidencePoints, setConfidencePoints] = useState(50);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [completedQuestions, setCompletedQuestions] = useState<string[]>([]);
  const [gameComplete, setGameComplete] = useState(false);
  
  const currentQuestion = interviewQuestions[currentQuestionIndex];
  
  const handleSelectAnswer = (answerId: string) => {
    setSelectedAnswer(answerId);
    setShowFeedback(true);
    
    const answer = currentQuestion.possibleAnswers.find(a => a.id === answerId);
    if (answer) {
      setConfidencePoints(prev => Math.min(Math.max(prev + answer.points, 0), 100));
      
      if (answer.points >= 10) {
        toast({
          title: "Star Answer!",
          description: "That was an excellent response!",
          duration: 3000,
        });
      }
    }
    
    setCompletedQuestions(prev => [...prev, currentQuestion.id]);
  };
  
  const handleNextQuestion = () => {
    if (currentQuestionIndex < interviewQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setGameComplete(true);
    }
  };
  
  const restartGame = () => {
    setCurrentQuestionIndex(0);
    setConfidencePoints(50);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setCompletedQuestions([]);
    setGameComplete(false);
  };
  
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'personal':
        return <Award size={16} />;
      case 'technical':
        return <Lightbulb size={16} />;
      case 'behavioral':
        return <Star size={16} />;
      default:
        return null;
    }
  };
  
  const getCategoryColor = (category: string): "purple" | "blue" | "green" | "yellow" => {
    switch (category) {
      case 'personal':
        return "purple";
      case 'technical':
        return "blue";
      case 'behavioral':
        return "green";
      default:
        return "yellow";
    }
  };
  
  return (
    <div className="max-w-3xl mx-auto">
      {!gameComplete ? (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Interview Quest</h1>
            <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm">
              <Briefcase className="text-primarypurple" />
              <span className="font-medium">Confidence:</span>
              <ProgressBar 
                value={confidencePoints} 
                max={100} 
                className="w-32" 
                color={confidencePoints > 70 ? "primary" : confidencePoints > 40 ? "yellow" : "blue"} 
              />
            </div>
          </div>
          
          <div className="mb-4 flex justify-between items-center">
            <Badge 
              label={`Question ${currentQuestionIndex + 1} of ${interviewQuestions.length}`}
              color="gray"
            />
            <Badge
              label={currentQuestion.category.charAt(0).toUpperCase() + currentQuestion.category.slice(1)}
              color={getCategoryColor(currentQuestion.category)}
              icon={getCategoryIcon(currentQuestion.category)}
            />
          </div>
          
          <Card className="p-6 mb-6">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 bg-lavender rounded-full flex items-center justify-center flex-shrink-0">
                <Mic className="text-primarypurple" size={20} />
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">{currentQuestion.question}</h3>
                <div className="bg-mint/50 p-3 rounded-lg text-sm flex gap-2">
                  <Lightbulb size={16} className="text-green-700 mt-0.5 flex-shrink-0" />
                  <p className="text-green-800">{currentQuestion.tips}</p>
                </div>
              </div>
            </div>
          </Card>
          
          <div className="space-y-4">
            <h3 className="font-medium text-gray-500">Select your answer:</h3>
            {currentQuestion.possibleAnswers.map((answer) => (
              <div key={answer.id}>
                <Button
                  onClick={() => handleSelectAnswer(answer.id)}
                  disabled={showFeedback}
                  className={`w-full justify-start text-left p-4 ${
                    selectedAnswer === answer.id
                      ? "bg-primarypurple text-white"
                      : "bg-white hover:bg-lavender/30"
                  }`}
                  variant="outline"
                >
                  {answer.text}
                </Button>
                
                {showFeedback && selectedAnswer === answer.id && (
                  <div className={`mt-2 p-3 rounded-lg text-sm animate-fade-in ${
                    answer.points >= 8
                      ? "bg-mint/50 text-green-800"
                      : answer.points >= 5
                      ? "bg-softyellow/50 text-yellow-800"
                      : "bg-softpink/50 text-red-800"
                  }`}>
                    <p>{answer.feedback}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          {showFeedback && (
            <div className="mt-6 text-center">
              <Button onClick={handleNextQuestion} className="nb-button-primary">
                {currentQuestionIndex < interviewQuestions.length - 1 ? "Next Question" : "Complete Interview"}
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-10 space-y-6">
          <div className="w-24 h-24 bg-primarypurple/10 rounded-full mx-auto flex items-center justify-center">
            <Briefcase size={40} className="text-primarypurple" />
          </div>
          <h2 className="text-2xl font-bold">Interview Complete!</h2>
          <p className="text-lg">
            You've finished the Interview Quest.<br />
            Your confidence level: <strong>{confidencePoints}%</strong>
          </p>
          
          <div className="max-w-sm mx-auto">
            {confidencePoints >= 80 ? (
              <div className="bg-mint p-4 rounded-lg">
                <p className="font-medium text-green-800">
                  Outstanding! You've shown excellent interview skills and confidence.
                </p>
              </div>
            ) : confidencePoints >= 50 ? (
              <div className="bg-softyellow p-4 rounded-lg">
                <p className="font-medium text-yellow-800">
                  Good effort! With a little more practice, you'll ace your interviews.
                </p>
              </div>
            ) : (
              <div className="bg-softpink p-4 rounded-lg">
                <p className="font-medium text-red-800">
                  Keep practicing! Interview skills develop with time and experience.
                </p>
              </div>
            )}
          </div>
          
          <Button onClick={restartGame} className="nb-button-primary mt-6">
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
};

export default InterviewQuest;
