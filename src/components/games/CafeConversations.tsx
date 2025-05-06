
import { useEffect, useState } from "react";
import { Smile, MessageCircle, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ProgressBar from "@/components/common/ProgressBar";
import { toast } from "@/components/ui/use-toast";

// Types for our conversation game
interface DialogueOption {
  id: string;
  text: string;
  feedback: string;
  socialPoints: number;
  nextSceneId?: string;
}

interface Character {
  name: string;
  avatar: string;
  role: string;
}

interface DialogueScene {
  id: string;
  character: Character;
  message: string;
  options: DialogueOption[];
  background: string;
}

// Sample data for the game
const cafeScenes: DialogueScene[] = [
  {
    id: "intro",
    character: {
      name: "Alex",
      avatar: "/placeholder.svg",
      role: "Friend"
    },
    message: "Hey there! It's great to see you. Would you like to join us for coffee?",
    options: [
      {
        id: "opt1",
        text: "Sure, I'd love to! How has your day been?",
        feedback: "Great choice! Showing interest in others is a wonderful way to build connections.",
        socialPoints: 10,
        nextSceneId: "scene2"
      },
      {
        id: "opt2",
        text: "OK, I guess.",
        feedback: "This response might come across as disinterested. Try showing more enthusiasm when accepting invitations.",
        socialPoints: 3,
        nextSceneId: "scene2"
      },
      {
        id: "opt3",
        text: "I don't like coffee.",
        feedback: "Instead of focusing on what you don't like, you could suggest an alternative or just join for the company.",
        socialPoints: 1,
        nextSceneId: "scene2"
      }
    ],
    background: "bg-peach"
  },
  {
    id: "scene2",
    character: {
      name: "Jordan",
      avatar: "/placeholder.svg",
      role: "New person"
    },
    message: "Alex told me you're interested in video games. I love them too! What are you playing these days?",
    options: [
      {
        id: "opt1",
        text: "I've been playing a few different games. Do you have any favorites?",
        feedback: "Excellent! You shared a bit about yourself and asked a question back to keep the conversation flowing.",
        socialPoints: 10,
        nextSceneId: "scene3"
      },
      {
        id: "opt2",
        text: "I play Minecraft and Animal Crossing.",
        feedback: "Good sharing! To keep the conversation going, consider asking what games they enjoy too.",
        socialPoints: 7,
        nextSceneId: "scene3"
      },
      {
        id: "opt3",
        text: "You wouldn't know the games I play.",
        feedback: "This response might come across as dismissive. Try to be more open when people show interest in your hobbies.",
        socialPoints: 2,
        nextSceneId: "scene3"
      }
    ],
    background: "bg-skyblue"
  },
  {
    id: "scene3",
    character: {
      name: "Server",
      avatar: "/placeholder.svg",
      role: "Café staff"
    },
    message: "Hello! What can I get for you today?",
    options: [
      {
        id: "opt1",
        text: "Hi there! Could I please have a hot chocolate? Thank you.",
        feedback: "Perfect! You were polite and clear with your order.",
        socialPoints: 10,
        nextSceneId: "complete"
      },
      {
        id: "opt2",
        text: "Hot chocolate, please.",
        feedback: "This is clear, but adding a greeting and 'thank you' makes interactions warmer.",
        socialPoints: 5,
        nextSceneId: "complete"
      },
      {
        id: "opt3",
        text: "Um... I don't know... maybe... hot chocolate?",
        feedback: "It's okay to be unsure, but practice can help you be more confident when ordering.",
        socialPoints: 3,
        nextSceneId: "complete"
      }
    ],
    background: "bg-mint"
  }
];

const CafeConversations = () => {
  const [currentScene, setCurrentScene] = useState<DialogueScene>(cafeScenes[0]);
  const [socialMeter, setSocialMeter] = useState(0);
  const [selectedOption, setSelectedOption] = useState<DialogueOption | null>(null);
  const [gameComplete, setGameComplete] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  
  const handleSelectOption = (option: DialogueOption) => {
    setSelectedOption(option);
    setShowFeedback(true);
    
    // Update social meter
    setSocialMeter(prev => Math.min(prev + option.socialPoints, 100));
    
    if (socialMeter >= 80) {
      toast({
        title: "Achievement Unlocked!",
        description: "Social Butterfly: You're a natural at conversations!",
        duration: 5000,
      });
    }
    
    // Check if game is complete
    if (option.nextSceneId === "complete") {
      setTimeout(() => {
        setGameComplete(true);
      }, 2000);
      return;
    }
    
    // Move to next scene after a delay
    setTimeout(() => {
      const nextScene = cafeScenes.find(scene => scene.id === option.nextSceneId);
      if (nextScene) {
        setCurrentScene(nextScene);
        setSelectedOption(null);
        setShowFeedback(false);
      }
    }, 2000);
  };
  
  const resetGame = () => {
    setCurrentScene(cafeScenes[0]);
    setSocialMeter(0);
    setSelectedOption(null);
    setShowFeedback(false);
    setGameComplete(false);
  };
  
  return (
    <div className="max-w-3xl mx-auto">
      {!gameComplete ? (
        <div className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Café Conversations</h1>
            <div className="flex items-center gap-2 bg-white p-2 rounded-lg shadow-sm">
              <Smile className="text-yellow-500" />
              <span className="font-medium">Social Meter:</span>
              <ProgressBar value={socialMeter} max={100} className="w-32" color="primary" />
            </div>
          </div>
          
          <Card className={`p-6 ${currentScene.background}`}>
            <div className="flex gap-4 items-start mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-white flex-shrink-0">
                <img 
                  src={currentScene.character.avatar} 
                  alt={currentScene.character.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="flex gap-2 items-center mb-1">
                  <h3 className="font-bold">{currentScene.character.name}</h3>
                  <span className="text-xs bg-white/50 px-2 py-0.5 rounded-full">
                    {currentScene.character.role}
                  </span>
                </div>
                <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm">
                  <p>{currentScene.message}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3 ml-16">
              {currentScene.options.map((option) => (
                <div key={option.id}>
                  <Button
                    onClick={() => handleSelectOption(option)}
                    disabled={showFeedback}
                    className={`w-full justify-start text-left py-3 px-4 ${
                      selectedOption?.id === option.id
                        ? "bg-primarypurple text-white"
                        : "bg-white hover:bg-lavender/30"
                    }`}
                  >
                    <MessageCircle size={16} className="mr-2 flex-shrink-0" />
                    <span>{option.text}</span>
                  </Button>
                  
                  {showFeedback && selectedOption?.id === option.id && (
                    <div className="mt-2 p-3 bg-white/80 backdrop-blur-sm rounded-lg text-sm border-l-4 border-primarypurple animate-fade-in">
                      <div className="flex items-start gap-2">
                        <ThumbsUp size={16} className="text-primarypurple mt-1 flex-shrink-0" />
                        <p>{option.feedback}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : (
        <div className="text-center py-10 space-y-6">
          <div className="w-24 h-24 bg-green-100 rounded-full mx-auto flex items-center justify-center">
            <ThumbsUp size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold">Congratulations!</h2>
          <p className="text-lg">
            You've completed the Café Conversations scenario.<br />
            Your final social score: <strong>{socialMeter}%</strong>
          </p>
          
          <div className="max-w-sm mx-auto">
            {socialMeter >= 80 ? (
              <div className="bg-mint p-4 rounded-lg">
                <p className="font-medium text-green-800">
                  Amazing job! You've shown excellent social skills and understanding.
                </p>
              </div>
            ) : socialMeter >= 50 ? (
              <div className="bg-softyellow p-4 rounded-lg">
                <p className="font-medium text-yellow-800">
                  Good effort! You're developing your social skills well.
                </p>
              </div>
            ) : (
              <div className="bg-softpink p-4 rounded-lg">
                <p className="font-medium text-red-800">
                  Keep practicing! Social skills improve with time and experience.
                </p>
              </div>
            )}
          </div>
          
          <Button onClick={resetGame} className="nb-button-primary mt-6">
            Play Again
          </Button>
        </div>
      )}
    </div>
  );
};

export default CafeConversations;
