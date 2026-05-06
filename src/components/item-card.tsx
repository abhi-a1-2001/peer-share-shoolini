import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Heart, MessageSquare } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface ItemCardProps {
  id: string;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  imageUrl: string;
  location: string;
}

export function ItemCard({ id, title, price, rating, reviews, category, imageUrl, location }: ItemCardProps) {
  return (
    <div className="group bg-card rounded-[2rem] overflow-hidden border border-border/50 hover:border-primary/30 hover:shadow-2xl transition-all duration-500">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image 
          src={imageUrl} 
          alt={title} 
          fill 
          className="object-cover group-hover:scale-110 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-4 inset-x-4 flex justify-between items-start">
          <Badge className="bg-white/80 backdrop-blur-md text-black border-none">{category}</Badge>
          <Button size="icon" variant="ghost" className="rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white hover:text-red-500">
            <Heart className="h-5 w-5" />
          </Button>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-lg line-clamp-1">{title}</h3>
          <div className="flex items-center gap-1 text-yellow-600 bg-yellow-400/10 px-2 py-0.5 rounded-lg">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span className="text-xs font-bold">{rating}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <p className="text-2xl font-black">₹{price}<span className="text-sm text-muted-foreground font-medium">/day</span></p>
          <Link href={`/chat?item=${id}`}>
            <Button size="sm" variant="outline" className="rounded-xl gap-2 border-primary/20 text-primary hover:bg-primary/5">
              <MessageSquare className="h-4 w-4" />
              Message
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}