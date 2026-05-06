import Link from 'next/link';
import { Hammer, Shirt, Laptop, Bike, BookOpen, ArrowRight, ShieldCheck, CreditCard, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ItemCard } from '@/components/item-card';
import { Button } from '@/components/ui/button';

// 1. Static Configuration moved outside to optimize performance
const CATEGORIES = [
  { icon: Hammer, name: 'Tools', color: 'bg-blue-500/10 text-blue-600' },
  { icon: Shirt, name: 'Clothing', color: 'bg-pink-500/10 text-pink-600' },
  { icon: Laptop, name: 'Tech', color: 'bg-purple-500/10 text-purple-600' },
  { icon: Bike, name: 'Leisure', color: 'bg-green-500/10 text-green-600' },
  { icon: BookOpen, name: 'Study', color: 'bg-orange-500/10 text-orange-600' },
] as const;

const TRUST_FEATURES = [
  {
    icon: Users,
    title: "Verified Shoolinians",
    description: "Every user is authenticated via Shoolini University SSO.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Transactions are powered by Shoolini internal credits.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance Covered",
    description: "All rentals are protected against accidental damage.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20 animate-in fade-in duration-700">
      {/* Hero Section - Improved Glassmorphism and Spacing */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent -z-10" />
        
        <div className="relative z-10 text-center max-w-4xl px-4">
          <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/20 bg-primary/5 text-primary animate-bounce">
            Official University Marketplace
          </Badge>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-foreground tracking-tight leading-tight">
            PeerShare <span className="text-primary">Shoolini</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Shoolini University's most trusted peer-to-peer rental marketplace. 
            Save money, reduce waste, and rent from your friends.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/categories">
              <Button size="lg" className="h-14 px-10 text-lg font-semibold rounded-full shadow-lg hover:shadow-primary/25 transition-all">
                Browse Items
              </Button>
            </Link>
           <Link href="/items/new">
  <Button size="lg" variant="secondary" className="h-14 px-8 text-lg font-bold rounded-full">
    Start Lending
  </Button>
</Link>
          </div>
        </div>
      </section>

      {/* Categories - Added Hover Effects and Better Icons */}
      <section className="max-w-7xl mx-auto w-full px-4">
        <div className="flex flex-col gap-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Browse by Category</h2>
              <p className="text-muted-foreground">What are you looking for today?</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
            {CATEGORIES.map((cat) => (
              <Link 
                href={`/categories?category=${cat.name.toLowerCase()}`} 
                key={cat.name}
                className="group relative p-8 bg-card rounded-3xl border border-border/50 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 text-center"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${cat.color}`}>
                  <cat.icon className="h-8 w-8" />
                </div>
                <span className="font-bold text-lg">{cat.name}</span>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="h-4 w-4 text-primary" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Items - Using Real Mapped Data */}
      <section className="max-w-7xl mx-auto w-full px-4">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Popular Near Shoolini</h2>
            <p className="text-muted-foreground">High-demand items in your campus area.</p>
          </div>
          <Link href="/categories">
            <Button variant="ghost" className="group text-primary font-semibold">
              View All <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PlaceHolderImages.slice(0, 3).map((img, idx) => (
            <ItemCard 
              key={img.id}
              id={img.id}
              title={img.description}
              price={[15, 25, 10][idx]}
              rating={4.8}
              reviews={24 + idx * 5}
              category={['Tools', 'Clothing', 'Tech'][idx]}
              imageUrl={img.imageUrl}
              location="Shoolini Main Campus"
            />
          ))}
        </div>
      </section>

      {/* Trust Banner - Modernized with Icons and Grids */}
      <section className="bg-primary/[0.03] border-y border-primary/10 py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12">
          {TRUST_FEATURES.map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4 p-6">
              <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center shadow-sm border border-border/50">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// Minimal helper Badge if shadcn isn't fully set up
function Badge({ children, className, variant }: any) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
      {children}
    </span>
  );
}