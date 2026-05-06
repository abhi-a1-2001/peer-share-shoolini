"use client";

import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function SignInPage() {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-secondary/5">
      <div className="w-full max-w-md bg-card rounded-[2.5rem] border border-border p-8 shadow-2xl shadow-primary/5">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome Back</h1>
          <p className="text-muted-foreground mt-2">Sign in with your Shoolini ID</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-sm font-semibold ml-1">University Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                type="email" 
                placeholder="name@shooliniuniversity.com" 
                className="pl-11 h-12 rounded-2xl bg-secondary/5 border-none focus-visible:ring-2 focus-visible:ring-primary"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                type="password" 
                placeholder="••••••••" 
                className="pl-11 h-12 rounded-2xl bg-secondary/5 border-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>

          <Button className="w-full h-12 rounded-2xl text-md font-bold group">
            Sign In 
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-border flex flex-col gap-4 text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account? <Link href="#" className="text-primary font-bold hover:underline">Register</Link>
          </p>
          <div className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
            <ShieldCheck className="h-3 w-3" />
            Secure University Authentication
          </div>
        </div>
      </div>
    </div>
  );
}