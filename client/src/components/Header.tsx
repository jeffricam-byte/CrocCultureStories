import { Link } from "wouter";
import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Button
            size="icon"
            variant="ghost"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-menu-toggle"
          >
            <Menu className="w-5 h-5" />
          </Button>

          <Link href="/" className="flex-1 md:flex-none">
            <h1 className="font-sans font-semibold text-sm md:text-base tracking-[0.15em] uppercase text-center md:text-left hover-elevate px-2 py-1 rounded-md" data-testid="link-home">
              THE CROC CULTURE
            </h1>
          </Link>

          <nav className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex absolute md:relative top-20 md:top-0 left-0 right-0 bg-background md:bg-transparent border-b md:border-0 border-border flex-col md:flex-row items-center gap-1 md:gap-2 p-4 md:p-0`}>
            <Link href="/lifestyle">
              <Button variant="ghost" size="sm" className="w-full md:w-auto text-xs tracking-[0.1em] uppercase font-medium" data-testid="link-lifestyle">
                Lifestyle
              </Button>
            </Link>
            <Link href="/travel">
              <Button variant="ghost" size="sm" className="w-full md:w-auto text-xs tracking-[0.1em] uppercase font-medium" data-testid="link-travel">
                Travel
              </Button>
            </Link>
            <Link href="/beauty">
              <Button variant="ghost" size="sm" className="w-full md:w-auto text-xs tracking-[0.1em] uppercase font-medium" data-testid="link-beauty">
                Beauty
              </Button>
            </Link>
            <Link href="/entertainment">
              <Button variant="ghost" size="sm" className="w-full md:w-auto text-xs tracking-[0.1em] uppercase font-medium" data-testid="link-entertainment">
                Entertainment
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="ghost" size="sm" className="w-full md:w-auto text-xs tracking-[0.1em] uppercase font-medium" data-testid="link-about">
                About
              </Button>
            </Link>
          </nav>

          <Button
            size="icon"
            variant="ghost"
            onClick={() => console.log('Search clicked')}
            data-testid="button-search"
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
