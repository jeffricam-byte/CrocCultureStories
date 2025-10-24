import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Instagram, Facebook } from "lucide-react";
import { SiTiktok, SiX } from "react-icons/si";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    console.log('Newsletter subscription:', email);
    setEmail("");
  };

  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-sans font-semibold text-lg tracking-[0.15em] uppercase mb-4" data-testid="text-footer-brand">
              THE CROC CULTURE
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Elevating culture, style, and stories through curated lifestyle content.
            </p>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-sm tracking-wider uppercase mb-4">Categories</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/lifestyle">
                <Button variant="ghost" size="sm" className="w-full justify-start text-sm hover-elevate" data-testid="link-footer-lifestyle">
                  Lifestyle
                </Button>
              </Link>
              <Link href="/travel">
                <Button variant="ghost" size="sm" className="w-full justify-start text-sm hover-elevate" data-testid="link-footer-travel">
                  Travel
                </Button>
              </Link>
              <Link href="/beauty">
                <Button variant="ghost" size="sm" className="w-full justify-start text-sm hover-elevate" data-testid="link-footer-beauty">
                  Beauty
                </Button>
              </Link>
              <Link href="/entertainment">
                <Button variant="ghost" size="sm" className="w-full justify-start text-sm hover-elevate" data-testid="link-footer-entertainment">
                  Entertainment
                </Button>
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-sm tracking-wider uppercase mb-4">About</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/about">
                <Button variant="ghost" size="sm" className="w-full justify-start text-sm hover-elevate" data-testid="link-footer-about">
                  About Us
                </Button>
              </Link>
              <Button variant="ghost" size="sm" className="w-full justify-start text-sm hover-elevate" data-testid="button-footer-contact">
                Contact
              </Button>
            </nav>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-sm tracking-wider uppercase mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe for exclusive content
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="text-sm"
                data-testid="input-newsletter-email"
              />
              <Button 
                onClick={handleSubscribe}
                className="bg-primary text-primary-foreground"
                data-testid="button-newsletter-subscribe"
              >
                Join
              </Button>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-primary mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © 2025 The Croc Culture. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            <Button 
              size="icon" 
              variant="ghost"
              onClick={() => console.log('Instagram clicked')}
              data-testid="button-social-instagram"
            >
              <Instagram className="w-5 h-5" />
            </Button>
            <Button 
              size="icon" 
              variant="ghost"
              onClick={() => console.log('TikTok clicked')}
              data-testid="button-social-tiktok"
            >
              <SiTiktok className="w-5 h-5" />
            </Button>
            <Button 
              size="icon" 
              variant="ghost"
              onClick={() => console.log('Facebook clicked')}
              data-testid="button-social-facebook"
            >
              <Facebook className="w-5 h-5" />
            </Button>
            <Button 
              size="icon" 
              variant="ghost"
              onClick={() => console.log('X clicked')}
              data-testid="button-social-x"
            >
              <SiX className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex gap-4">
            <Button variant="ghost" size="sm" className="text-sm hover-elevate" data-testid="link-footer-privacy">
              Privacy Policy
            </Button>
            <Button variant="ghost" size="sm" className="text-sm hover-elevate" data-testid="link-footer-terms">
              Terms of Service
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
