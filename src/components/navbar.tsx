import Link from 'next/link';
import { User, LogIn, Laptop } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  return (
    <nav className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg transition-transform group-hover:rotate-12">
            <Laptop className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-black tracking-tighter text-foreground">
            PeerShare<span className="text-primary">.</span>
          </span>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/categories" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
            Browse Market
          </Link>
          <Link href="/items/new" className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors">
            Lend Gear
          </Link>
        </div>
        
        {/* Auth Actions */}
        <div className="flex items-center gap-3">
          <Link href="/auth/signin">
            <Button variant="ghost" className="hidden sm:flex font-bold text-muted-foreground hover:text-primary">
              Log In
            </Button>
          </Link>
          
          <Link href="/auth/signin">
            <Button variant="default" className="gap-2 rounded-full px-6 font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all">
              <LogIn className="h-4 w-4" />
              Sign Up
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}