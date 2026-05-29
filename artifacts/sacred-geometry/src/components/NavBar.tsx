import React from 'react';
import { Link, useLocation } from 'wouter';
import { Hexagon, Sparkles, Compass, Shapes, Home, Flower2, ImageIcon, GitBranch, User, Layers, Library } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Gallery', icon: Home },
  { href: '/playground', label: 'Playground', icon: Shapes },
  { href: '/gea-calculator', label: 'GEA', icon: Compass },
  { href: '/mandala', label: 'Mandala', icon: Flower2 },
  { href: '/motifs', label: 'Motifs', icon: Hexagon },
  { href: '/throughline', label: 'Throughline', icon: GitBranch },
  { href: '/face-studio', label: 'Face', icon: User },
  { href: '/library', label: 'Library', icon: Library },
  { href: '/decompose', label: 'Decompose', icon: Layers },
  { href: '/image-analysis', label: 'Analysis', icon: ImageIcon },
];

export function NavBar() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-t-0 border-x-0 border-b border-primary/20">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 flex items-center justify-between h-14">
        <Link href="/" className="flex items-center gap-2 text-primary font-display text-lg tracking-wider">
          <Sparkles className="w-5 h-5" />
          <span className="hidden sm:inline">Sacred Geometry</span>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map(item => {
            const isActive = location === item.href || (item.href !== '/' && location.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-primary/15 text-primary border border-primary/30'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
