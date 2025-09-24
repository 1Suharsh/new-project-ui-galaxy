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

interface SimpleChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function SimpleChatbot({ isOpen, onToggle }: SimpleChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "Welcome to the Internship Assistant! I'm here to help you find the perfect internship opportunity. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase().trim();
    
    // Greetings
    if (input.includes("hello") || input.includes("hi") || input.includes("hey")) {
      return "Hello! Welcome to your internship journey. I'm here to guide you through the available opportunities. What would you like to know?";
    }
    
    // Form help
    if (input.includes("form") || input.includes("fill") || input.includes("how to")) {
      return "To start your internship journey, follow these steps:\n\n1. Click the 'Get Started' button on the home page\n2. Fill out your profile with:\n   • Your education level\n   • Your skills\n   • Your preferred sectors\n   • Your desired location\n3. Click 'Find My Internships' to discover opportunities!";
    }
    
    // Sector interest explanation
    if (input.includes("sector") || input.includes("sector interest")) {
      return "Sector interests help us find internships in your preferred field! Here are the available sectors:\n\n• IT: Software development, web development, cybersecurity\n• Education: Teaching, educational support\n• Healthcare: Medical support, healthcare administration\n• Finance: Financial analysis, accounting\n• Government: Public service, administration\n• Marketing: Digital marketing, social media\n\nChoose the sectors that align with your career goals!";
    }
    
    // Skills explanation
    if (input.includes("skills") || input.includes("no skills")) {
      return "Everyone starts somewhere! Here are some common skills that are valuable:\n\n• Communication: Working with teams and clients\n• Teamwork: Collaborating effectively\n• Problem Solving: Finding solutions to challenges\n• Basic computer skills: Using common software\n• Willingness to learn: Adapting to new tasks\n\nRemember: Many internships provide training, so don't worry if you're not an expert yet!";
    }
    
    // Application process
    if (input.includes("apply") || input.includes("application")) {
      return "Ready to apply? Here's what you need to do:\n\n1. Complete your profile\n2. Review your personalized recommendations\n3. Click 'Apply Now' on internships that interest you\n4. Follow the application instructions\n\nTips for successful applications:\n• Customize your resume for each position\n• Write a cover letter explaining your interest\n• Highlight your relevant experiences\n• Follow up after submitting your application";
    }
    
    // Location questions
    if (input.includes("location") || input.includes("city") || input.includes("state")) {
      return "Location preference helps us find internships in your preferred area! We have opportunities in major cities across India including:\n\n• Bengaluru, Delhi, Mumbai, Hyderabad\n• Pune, Chennai, Kolkata, Ahmedabad\n• Jaipur, Lucknow, Patna, Ranchi\n• And many more locations!\n\nChoose a location where you'd like to work during your internship.";
    }
    
    // Education questions
    if (input.includes("education") || input.includes("qualification")) {
      return "Your education level helps us match you with the right opportunities:\n\n• 12th pass: Entry-level positions, data entry, support roles\n• Diploma: Technical roles, specialized positions\n• Undergraduate: Most internships, learning opportunities\n• Postgraduate: Advanced roles, research positions\n\nSelect your current or completed education level for the best matches!";
    }
    
    // Duration and stipend
    if (input.includes("duration") || input.includes("stipend") || input.includes("payment")) {
      return "Internships typically last 3-6 months, depending on the position. Stipends vary by role and location:\n\n• Entry-level: ₹7,000-10,000/month\n• Mid-level: ₹11,000-15,000/month\n• Advanced: ₹16,000-18,000/month\n\nThe exact duration and stipend are listed on each internship card. Consider your availability and financial needs when applying!";
    }
    
    // Help and support
    if (input.includes("help") || input.includes("support")) {
      return "I'm your internship assistant! You can ask me about:\n\n• How to fill out your profile\n• Available sectors and skills\n• Application process\n• Education requirements\n• Location options\n• Internship duration and stipends\n\nWhat would you like to know more about?";
    }
    
    // Default response
    return "I'm your internship assistant! You can ask me about:\n\n• How to fill out your profile\n• Available sectors and skills\n• Application process\n• Education requirements\n• Location options\n• Internship details\n\nWhat would you like to know?";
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
        className="fixed bottom-6 right-6 z-50 rounded-full w-14 h-14"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)]">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <CardTitle className="text-lg">Internship Assistant</CardTitle>
            </div>
            <Button
              onClick={onToggle}
              variant="ghost"
              size="sm"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <Badge variant="secondary">
            Online
          </Badge>
        </CardHeader>
        <CardContent className="p-0">
          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-muted/50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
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
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-input rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                rows={2}
              />
              <Button
                onClick={handleSendMessage}
                disabled={inputText.trim() === ""}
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