"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Send, X, Bot, Rocket, Star } from "lucide-react";

interface ChatMessage {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface SpaceChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function SpaceChatbot({ isOpen, onToggle }: SpaceChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "🚀 Welcome to the Space Internship Assistant! I'm here to help you navigate through the cosmos of opportunities. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase().trim();
    
    // Greetings
    if (input.includes("hello") || input.includes("hi") || input.includes("hey")) {
      return "🌟 Hello there, space explorer! Welcome to your internship journey among the stars. What cosmic opportunities shall we discover today?";
    }
    
    // Form help
    if (input.includes("form") || input.includes("fill") || input.includes("how to")) {
      return "📝 To launch your internship mission, follow these stellar steps:\n\n1. 🚀 Click the 'Get Started' button on the launchpad\n2. 🌟 Fill out your cosmic profile with:\n   • Your education level\n   • Your stellar skills\n   • Your preferred space sectors\n   • Your mission location\n3. 🛸 Hit 'Find My Internships' to discover your cosmic opportunities!";
    }
    
    // Sector interest explanation
    if (input.includes("sector") || input.includes("sector interest")) {
      return "🌌 Sector interests are like choosing your favorite galaxy to explore! Here are the cosmic sectors available:\n\n• 💻 IT Galaxy: Software development, web development\n• 🎓 Education Nebula: Teaching, educational support\n• 🏥 Healthcare Constellation: Medical support, healthcare\n• 💰 Finance Stars: Financial analysis, accounting\n• 🏛️ Government Universe: Public service, administration\n• 📈 Marketing Cosmos: Digital marketing, social media\n\nChoose the sectors that align with your career mission!";
    }
    
    // Skills explanation
    if (input.includes("skills") || input.includes("no skills")) {
      return "⭐ Every astronaut starts with basic training! Here are some essential space skills:\n\n• 🌟 Communication: Connecting with mission control\n• 🤝 Teamwork: Working with your space crew\n• 🔍 Problem Solving: Navigating through challenges\n• 💻 Computer skills: Operating your station controls\n• 🚀 Willingness to learn: Exploring new frontiers\n\nRemember: Every space mission begins with training. Many internships provide stellar skill development!";
    }
    
    // Application process
    if (input.includes("apply") || input.includes("application")) {
      return "🎯 Ready for launch? Here's your mission checklist:\n\n1. 📋 Complete your cosmic profile\n2. 🔭 Review your personalized constellation of opportunities\n3. 🚀 Click 'Apply Now' on internships that call to you\n4. 📡 Follow the application transmission protocols\n\nMission success tips:\n• Customize your space resume for each position\n• Send a transmission (cover letter) explaining your interest\n• Highlight your relevant mission experience\n• Follow up after sending your application signal";
    }
    
    // Location questions
    if (input.includes("location") || input.includes("city") || input.includes("state")) {
      return "🌍 Location preference helps us find internships in your preferred space station! We have opportunities in major space hubs across India including:\n\n• 🌟 Bengaluru, Delhi, Mumbai, Hyderabad\n• 🌟 Pune, Chennai, Kolkata, Ahmedabad\n• 🌟 Jaipur, Lucknow, Patna, Ranchi\n• 🌟 And many more space stations!\n\nChoose a location where you'd like to begin your cosmic internship mission!";
    }
    
    // Education questions
    if (input.includes("education") || input.includes("qualification")) {
      return "🎓 Your education level helps us match you with the right space missions:\n\n• 🌟 12th pass: Entry-level positions, space data entry, support roles\n• 🪐 Diploma: Technical roles, specialized space positions\n• 🚀 Undergraduate: Most internships, learning opportunities\n• 💫 Postgraduate: Advanced roles, research positions\n\nSelect your current or completed education level for the best cosmic matches!";
    }
    
    // Duration and stipend
    if (input.includes("duration") || input.includes("stipend") || input.includes("payment")) {
      return "⏰ Space missions typically last 3-6 months, depending on the position. Mission rewards (stipends) vary by role and location:\n\n• 🌟 Entry-level: ₹7,000-10,000/month\n• 🪐 Mid-level: ₹11,000-15,000/month\n• 🚀 Advanced: ₹16,000-18,000/month\n\nThe exact duration and mission rewards are listed on each internship card. Consider your availability and resource needs for your space mission!";
    }
    
    // Help and support
    if (input.includes("help") || input.includes("support")) {
      return "🛸 I'm your mission control! You can ask me about:\n\n• 📝 How to fill out your cosmic profile\n• 🌌 Space sectors and stellar skills\n• 🚀 Application mission protocols\n• 🎓 Education requirements\n• 🌍 Mission locations\n• ⏰ Internship duration and rewards\n\nWhat cosmic questions do you have for mission control?";
    }
    
    // Default response
    return "🌟 I'm your space internship assistant! You can ask me about:\n\n• 📝 How to fill out your cosmic profile\n• 🌌 Space sectors and stellar skills\n• 🚀 Application mission protocols\n• 🎓 Education requirements\n• 🌍 Mission locations\n• ⏰ Internship details\n\nWhat cosmic adventure shall we embark on?";
  };

  const handleSendMessage = () => {
    if (inputText.trim() === "") return;

    const userMessage: ChatMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputText("");

    // Simulate bot response after a short delay
    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: messages.length + 2,
        text: getBotResponse(inputText),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        size="lg"
        className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 shadow-lg"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)]">
      <Card className="bg-slate-900/95 backdrop-blur-sm border-slate-700 text-slate-100 shadow-2xl">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Rocket className="w-5 h-5 text-blue-400" />
              <CardTitle className="text-lg text-blue-300">🚀 Space Assistant</CardTitle>
            </div>
            <Button
              onClick={onToggle}
              variant="ghost"
              size="sm"
              className="text-slate-300 hover:text-slate-100"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <Badge variant="secondary" className="bg-blue-900/50 text-blue-200">
            <Star className="w-3 h-3 mr-1" />
            Online
          </Badge>
        </CardHeader>
        <CardContent className="p-0">
          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-slate-800/30">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 ${
                    message.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-700/80 border border-slate-600 text-slate-100"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-slate-700">
            <div className="flex gap-2">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your space message..."
                className="flex-1 px-3 py-2 bg-slate-800/50 border border-slate-600 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-100 placeholder-slate-400"
                rows={2}
              />
              <Button
                onClick={handleSendMessage}
                disabled={inputText.trim() === ""}
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}