"use client";

import React, { useState } from 'react';
import { MessageCircle, X, Send, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="mb-4 w-80 h-96 bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          <div className="p-4 bg-primary text-primary-foreground flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <h3 className="font-bold">Peer Support</h3>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="hover:bg-primary-foreground/10 text-white h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto bg-secondary/5 space-y-4">
            <div className="bg-muted p-3 rounded-2xl rounded-tl-none text-sm max-w-[80%]">
              Hey! Need help with a rental? Ask me anything.
            </div>
          </div>

          <div className="p-3 border-t bg-card flex gap-2">
            <Input placeholder="Type a message..." className="text-sm h-10 rounded-xl" />
            <Button size="icon" className="h-10 w-10 rounded-xl">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <Button 
        size="lg" 
        onClick={() => setIsOpen(!isOpen)}
        className="h-16 w-16 rounded-full shadow-2xl hover:scale-110 transition-transform bg-primary"
      >
        <MessageCircle className="h-8 w-8" />
      </Button>
    </div>
  );
}