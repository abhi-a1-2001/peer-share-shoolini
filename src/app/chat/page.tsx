"use client";

import React, { useState } from 'react';
import { Send, ArrowLeft, ShieldCheck, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'other', text: "Hey! I saw you're interested in my item. It's available for pickup at the cafeteria.", time: '11:00 AM' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setMessages([...messages, {
      id: Date.now(),
      sender: 'me',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setInput('');
  };

  return (
    <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-64px)] bg-background border-x">
      {/* Chat Header */}
      <div className="p-4 border-b flex items-center justify-between bg-card">
        <div className="flex items-center gap-3">
          <Link href="/categories">
            <Button variant="ghost" size="icon" className="rounded-full"><ArrowLeft /></Button>
          </Link>
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
            S
          </div>
          <div>
            <p className="font-bold leading-tight">Shoolini Lender</p>
            <p className="text-xs text-green-500 font-medium">Online</p>
          </div>
        </div>
        <Button variant="ghost" size="icon"><MoreHorizontal /></Button>
      </div>

      {/* Safety Notice */}
      <div className="bg-yellow-500/5 p-2 flex items-center justify-center gap-2 text-[10px] text-yellow-700 font-bold uppercase tracking-wider border-b">
        <ShieldCheck className="h-3 w-3" />
        Always meet in public campus areas for exchanges
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-3xl ${
              msg.sender === 'me' 
              ? 'bg-primary text-primary-foreground rounded-tr-none' 
              : 'bg-muted text-foreground rounded-tl-none'
            }`}>
              <p className="text-sm">{msg.text}</p>
              <p className="text-[10px] mt-1 opacity-70 text-right">{msg.time}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <form onSubmit={handleSend} className="p-4 bg-card border-t flex gap-2">
        <Input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about the item..." 
          className="rounded-full bg-muted border-none h-12 px-6"
        />
        <Button type="submit" size="icon" className="h-12 w-12 rounded-full shrink-0">
          <Send className="h-5 w-5" />
        </Button>
      </form>
    </div>
  );
}