import React, { useState } from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AiAssistant() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', text: 'Greetings. I am the AutoCA Sovereign Neural Engine. How may I assist with your financial intelligence today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        id: Date.now() + 1, 
        role: 'assistant', 
        text: 'Analyzing the provided context against current regulatory frameworks. The compliance implications suggest further documentation may be required.' 
      }]);
    }, 1000);
  };

  return (
    <PortalLayout>
      <div className="h-[calc(100vh-10rem)] flex flex-col bg-card/40 backdrop-blur-xl border border-card-border rounded-2xl overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent pointer-events-none" />
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10">
          <AnimatePresence>
            {messages.map(msg => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                  msg.role === 'assistant' 
                    ? 'bg-secondary/20 border-secondary text-secondary' 
                    : 'bg-primary/20 border-primary text-primary'
                }`}>
                  {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
                </div>
                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  msg.role === 'assistant' 
                    ? 'bg-background border border-card-border text-foreground shadow-sm' 
                    : 'bg-primary text-primary-foreground shadow-md'
                }`}>
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="p-4 border-t border-card-border bg-background/80 backdrop-blur relative z-10">
          <form onSubmit={handleSend} className="relative flex items-center">
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Query the sovereign intelligence network..." 
              className="pr-12 bg-card/50 border-card-border/50 h-12"
            />
            <Button 
              type="submit" 
              size="icon" 
              variant="ghost" 
              className="absolute right-1 text-primary hover:text-primary/80 hover:bg-primary/10"
            >
              <Send size={18} />
            </Button>
          </form>
        </div>
      </div>
    </PortalLayout>
  );
}