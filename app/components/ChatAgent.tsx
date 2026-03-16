"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Minimize2, Maximize2 } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "agent";
  content: string;
  timestamp: Date;
}

const agentResponses: Record<string, string> = {
  default: "Hi! I'm Rida Khan's  Agent. I can tell you about Rida's skills in React, TypeScript, Next.js, and Python. What would you like to know?",
  react: "Rida is an expert in React with 5+ years of experience. She has built complex state management systems, custom hooks, and performance-optimized applications using React 18+ features like Server Components and Suspense.",
  typescript: "Rida has deep TypeScript expertise, implementing 100% type-safe applications with advanced patterns like discriminated unions, generics, and utility types. She's contributed to TypeScript ecosystem tools.",
  nextjs: "Rida specializes in Next.js 15 App Router, implementing server-side rendering, static site generation, and ISR. She's built enterprise-grade applications with authentication, database integration, and real-time features.",
  python: "Rida is proficient in Python for AI/ML integration, building REST APIs with FastAPI, data processing pipelines, and integrating with LLM APIs like OpenAI and Anthropic.",
  ai: "Rida has extensive experience building AI-powered features including chat interfaces, recommendation systems, and agentic AI workflows. She integrates Python ML models with React frontends.",
  frontend: "Rida is a Senior Frontend Engineer with expertise in React, TypeScript, Tailwind CSS, and modern animation libraries like Framer Motion. She focuses on performance, accessibility, and UX.",
  default_skill: "Feel free to ask about specific skills like React, TypeScript, Next.js, Python, AI integration, or frontend development! Say 'contact' for contact details!",
  contact: "You can contact Rida WhatsApp: +92 316 2585596 Email: krida4557@gmail.com\\n• LinkedIn: https://linkedin.com/in/rida-khan-799b182ba"
};

export default function ChatAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "agent",
      content: agentResponses.default,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAgentResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes("react")) return agentResponses.react;
    if (input.includes("typescript")) return agentResponses.typescript;
    if (input.includes("nextjs") || input.includes("next.js")) return agentResponses.nextjs;
    if (input.includes("python")) return agentResponses.python;
    if (input.includes("ai") || input.includes("machine learning") || input.includes("ml")) return agentResponses.ai;
    if (input.includes("contact") || input.includes("email") || input.includes("whatsapp") || input.includes("linkedin") || input.includes("phone") || input.includes("reach")) return agentResponses.contact;
    if (input.includes("frontend") || input.includes("front-end")) return agentResponses.frontend;
    if (input.includes("skill") || input.includes("can you do") || input.includes("abilities")) return agentResponses.default_skill;
    
    return "That's a great question! Feel free to ask about Rida's specific skills in React, TypeScript, Next.js, Python, or AI integration. Say 'contact' for contact details!";
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate agent response
    setTimeout(() => {
      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "agent",
        content: getAgentResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, agentMessage]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-[#8B5CF6] to-[#CCFF00] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
      >
        <Bot className="w-8 h-8 text-[#0A0A0A]" />
        <span className="absolute top-0 right-0 w-4 h-4 bg-[#CCFF00] rounded-full border-2 border-[#0A0A0A]" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              width: isMinimized ? 320 : 400,
              height: isMinimized ? 60 : 500 
            }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-50 glass rounded-3xl overflow-hidden flex flex-col"
            style={{ maxHeight: isMinimized ? 60 : 500 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#8B5CF6] to-[#CCFF00] rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#0A0A0A]" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">Portfolio Agent</h4>
                  <p className="text-xs text-zinc-400">Ask about Rida's skills</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {isMinimized ? (
                    <Maximize2 className="w-4 h-4 text-zinc-400" />
                  ) : (
                    <Minimize2 className="w-4 h-4 text-zinc-400" />
                  )}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-zinc-400" />
                </button>
              </div>
            </div>

            {/* Messages */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      {message.role === "agent" && (
                        <div className="w-8 h-8 bg-gradient-to-br from-[#8B5CF6] to-[#CCFF00] rounded-full flex items-center justify-center flex-shrink-0">
                          <Bot className="w-4 h-4 text-[#0A0A0A]" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                          message.role === "user"
                            ? "bg-[#8B5CF6] text-white"
                            : "bg-white/10 text-zinc-200"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-line">{message.content}</p>
                      </div>
                      {message.role === "user" && (
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                          <User className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-white/10">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Ask about skills..."
                      className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#8B5CF6]/50"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSendMessage}
                      className="w-10 h-10 bg-[#CCFF00] rounded-full flex items-center justify-center"
                    >
                      <Send className="w-4 h-4 text-[#0A0A0A]" />
                    </motion.button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
