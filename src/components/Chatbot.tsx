"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Send, X, Bot } from "lucide-react";

interface ChatMessage {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface ChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Chatbot({ isOpen, onToggle }: ChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "Hello! I'm your internship assistant. I'm here to help you navigate the PM Internship Recommender platform. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase().trim();
    
    // Greetings
    if (input.includes("hello") || input.includes("hi") || input.includes("hey")) {
      return "Hello! Welcome to PM Internship Recommender. I'm here to help you find the perfect internship opportunity. Feel free to ask me anything!";
    }
    
    // Form help
    if (input.includes("form") || input.includes("fill") || input.includes("how to")) {
      return "To get started, click the 'Get Started' button on the landing page. Then fill out the form with your:\n\n• Education level (12th pass, Diploma, Undergraduate, or Postgraduate)\n• Skills (select multiple options that apply to you)\n• Sector interests (choose sectors you're interested in)\n• Location preference (select your preferred city/state)\n\nOnce completed, click 'Find My Internships' to see personalized recommendations!";
    }
    
    // Sector interest explanation
    if (input.includes("sector") || input.includes("sector interest")) {
      return "Sector interests refer to the industries or fields you'd like to work in. For example:\n\n• IT: Software development, web development, cybersecurity\n• Education: Teaching, educational support\n• Healthcare: Medical support, healthcare administration\n• Finance: Financial analysis, accounting\n• Government: Public service, administration\n• Marketing: Digital marketing, social media\n\nChoose sectors that align with your career goals and interests!";
    }
    
    // Skills explanation
    if (input.includes("skills") || input.includes("no skills")) {
      return "Don't worry if you feel you don't have many skills! Everyone starts somewhere. Here are some tips:\n\n• Communication: Ability to talk and work with others\n• Teamwork: Working well in groups\n• Problem Solving: Finding solutions to challenges\n• Basic computer skills: Using computers and software\n• Willingness to learn: Being open to new experiences\n\nEven if you're just starting, select skills you're willing to develop. Many internships provide training!";
    }
    
    // Application process
    if (input.includes("apply") || input.includes("application")) {
      return "To apply for internships:\n\n1. Fill out the form with your details\n2. Review your personalized recommendations\n3. Click 'Apply Now' on internships that interest you\n4. Follow the application instructions provided\n\nTips for successful applications:\n• Tailor your resume to each position\n• Write a cover letter explaining your interest\n• Highlight relevant skills and experiences\n• Follow up after submitting your application";
    }
    
    // Location questions
    if (input.includes("location") || input.includes("city") || input.includes("state")) {
      return "Location preference helps us find internships near you. We have opportunities in major cities across India including:\n\n• Bengaluru, Delhi, Mumbai, Hyderabad\n• Pune, Chennai, Kolkata, Ahmedabad\n• Jaipur, Lucknow, Patna, Ranchi\n• And many more!\n\nChoose a location where you'd be willing to work or relocate to for the internship duration.";
    }
    
    // Education questions
    if (input.includes("education") || input.includes("qualification")) {
      return "Education level helps us match you with appropriate internships:\n\n• 12th pass: Entry-level positions, data entry, support roles\n• Diploma: Technical roles, specialized positions\n• Undergraduate: Most internships, learning opportunities\n• Postgraduate: Advanced roles, research positions\n\nSelect your current or completed education level for the best matches!";
    }
    
    // Duration and stipend
    if (input.includes("duration") || input.includes("stipend") || input.includes("payment")) {
      return "Internships typically last 3-6 months, depending on the position. Stipends vary by role and location:\n\n• Entry-level: ₹7,000-10,000/month\n• Mid-level: ₹11,15,000/month\n• Advanced: ₹16,000-18,000/month\n\nThe exact duration and stipend are listed on each internship card. Consider your availability and financial needs when applying!";
    }
    
    // Help and support
    if (input.includes("help") || input.includes("support")) {
      return "I'm here to help! You can ask me about:\n\n• How to fill out the form\n• What sector interests mean\n• Skills and qualifications\n• Application process\n• Location preferences\n• Education requirements\n• Internship duration and stipends\n\nWhat would you like to know more about?";
    }
    
    // Default response
    return "I'm here to help you with the PM Internship Recommender platform. You can ask me about:\n\n• How to fill out the form\n• Sector interests and skills\n• Application process\n• Education requirements\n• Location preferences\n• Internship details\n\nWhat specific question do you have?";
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
        className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 shadow-2xl"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)]">
      <Card className="bg-black/40 backdrop-blur-md border-purple-400/30 text-purple-100 shadow-2xl">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-purple-400" />
              <CardTitle className="text-lg text-purple-100">Internship Assistant</CardTitle>
            </div>
            <Button
              onClick={onToggle}
              variant="ghost"
              size="sm"
              className="text-purple-300 hover:text-purple-100"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <Badge variant="secondary" className="bg-purple-900/50 backdrop-blur-md border-purple-400/30 text-purple-200">
            Online
          </Badge>
        </CardHeader>
        <CardContent className="p-0">
          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-black/20">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 ${
                    message.sender === "user"
                      ? "bg-purple-600 text-white"
                      : "bg-black/40 border border-purple-400/30 text-purple-100"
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
          <div className="p-4 border-t border-purple-400/30">
            <div className="flex gap-2">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 bg-black/40 border border-purple-400/30 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-purple-100"
                rows={2}
              />
              <Button
                onClick={handleSendMessage}
                disabled={inputText.trim() === ""}
                className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 text-white"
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