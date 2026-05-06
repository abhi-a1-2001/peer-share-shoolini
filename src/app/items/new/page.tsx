"use client";

import React, { useState } from 'react';
import { Camera, IndianRupee, Tag, Info, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function NewItemPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-md mx-auto mt-20 p-8 text-center bg-card rounded-3xl border border-border animate-in zoom-in-95">
        <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">Item Listed!</h2>
        <p className="text-muted-foreground mb-6">Your item is now visible to other Shoolinians.</p>
        <Button onClick={() => window.location.href = '/categories'} className="w-full">
          Browse Listings
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Lend an Item</h1>
        <p className="text-muted-foreground">Turn your unused gear into Shoolini credits.</p>
      </div>

      <form className="space-y-8 bg-card p-8 rounded-3xl border border-border shadow-sm" 
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
        
        {/* Photo Upload Placeholder */}
        <div className="space-y-2">
          <label className="text-sm font-semibold flex items-center gap-2">
            <Camera className="h-4 w-4" /> Item Photo
          </label>
          <div className="border-2 border-dashed border-muted rounded-2xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer bg-secondary/5">
            <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
          </div>
        </div>

        {/* Item Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold flex items-center gap-2">
              <Tag className="h-4 w-4" /> Item Name
            </label>
            <Input placeholder="e.g. Scientific Calculator" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold flex items-center gap-2">
              <IndianRupee className="h-4 w-4" /> Price per Day
            </label>
            <Input type="number" placeholder="₹" required />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold flex items-center gap-2">
            <Info className="h-4 w-4" /> Description
          </label>
          <textarea 
            className="w-full min-h-[100px] p-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
            placeholder="Condition, included accessories, or pick-up instructions..."
            required
          />
        </div>

        <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold rounded-2xl">
          List My Item
        </Button>
      </form>
    </div>
  );
}
