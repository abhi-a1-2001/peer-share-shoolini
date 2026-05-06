"use client";

import React, { useState, useMemo } from 'react';
import { 
  Hammer, 
  Shirt, 
  Laptop, 
  Bike, 
  BookOpen, 
  Search, 
  SlidersHorizontal,
  PackageSearch 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ItemCard } from '@/components/item-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// 1. Move static data outside component to prevent re-renders
const CATEGORIES = [
  { icon: Hammer, name: 'Tools' },
  { icon: Shirt, name: 'Clothing' },
  { icon: Laptop, name: 'Tech' },
  { icon: Bike, name: 'Leisure' },
  { icon: BookOpen, name: 'Study' },
] as const; // 'as const' makes the names literal types for better intellisense

export default function CategoriesPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // 2. Optimized Filtering Logic
  // useMemo ensures we only recalculate the list when search or category changes
  const filteredItems = useMemo(() => {
    return PlaceHolderImages.map((img, idx) => ({
      ...img,
      // Injecting metadata since placeholder-images is likely just IDs and URLs
      price: [15, 25, 10, 50, 20, 30][idx % 6],
      rating: Number((4.5 + (idx % 5) * 0.1).toFixed(1)),
      reviews: 12 + idx * 3,
      category: ['Tools', 'Clothing', 'Tech', 'Tech', 'Tech', 'Leisure'][idx % 6],
      location: "Shoolini Main Campus"
    })).filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in duration-500">
      <header className="mb-12 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">Browse Shoolini</h1>
            <p className="text-muted-foreground mt-1">Find what you need, shared by your peers.</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search items..." 
              className="pl-10 h-12 bg-card border-border/50 focus-visible:ring-primary shadow-sm" 
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge 
            variant={activeCategory === 'All' ? 'default' : 'outline'} 
            className="px-4 py-2 cursor-pointer transition-all hover:scale-105"
            onClick={() => setActiveCategory('All')}
          >
            All Items
          </Badge>
          
          {CATEGORIES.map((cat) => (
            <Badge 
              key={cat.name}
              variant={activeCategory === cat.name ? 'default' : 'outline'} 
              className="px-4 py-2 cursor-pointer flex items-center gap-2 transition-all hover:scale-105"
              onClick={() => setActiveCategory(cat.name)}
            >
              <cat.icon className="h-3.5 w-3.5" />
              {cat.name}
            </Badge>
          ))}
          
          <Button variant="ghost" size="sm" className="ml-auto text-muted-foreground hover:text-primary">
            <SlidersHorizontal className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </header>

      {/* 3. Empty State Handling */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <ItemCard 
              key={item.id}
              id={item.id}
              title={item.description}
              price={item.price}
              rating={item.rating}
              reviews={item.reviews}
              category={item.category}
              imageUrl={item.imageUrl}
              location={item.location}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-32 border-2 border-dashed rounded-3xl border-muted/20">
          <PackageSearch className="h-12 w-12 mx-auto text-muted/50 mb-4" />
          <h3 className="text-xl font-semibold">No items found</h3>
          <p className="text-muted-foreground mt-2">Try adjusting your search or category filters.</p>
          <Button 
            className="mt-6" 
            variant="outline" 
            onClick={() => {setSearchQuery(''); setActiveCategory('All');}}
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}