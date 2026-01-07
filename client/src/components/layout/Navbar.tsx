import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { navLinks, logoImage } from '@/data/mockData';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onInquiryClick?: () => void;
}

export default function Navbar({ onInquiryClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-sidebar text-sidebar-foreground shadow-lg" data-testid="navbar">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
            <div className="bg-white rounded-md p-1">
              <img 
                src={logoImage} 
                alt="Travel Together" 
                className="h-10 w-auto object-contain"
              />
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover-elevate ${
                  location === link.path
                    ? 'text-primary'
                    : 'text-sidebar-foreground/80 hover:text-primary'
                }`}
                data-testid={`link-nav-${link.name.toLowerCase().replace(' ', '-')}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              onClick={() => {
                onInquiryClick?.();
              }}
              data-testid="button-inquiry-nav"
            >
              Plan Your Trip
            </Button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md hover-elevate"
            data-testid="button-mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-sidebar border-t border-sidebar-border"
            data-testid="mobile-menu"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors hover-elevate ${
                    location === link.path
                      ? 'text-primary bg-sidebar-accent'
                      : 'text-sidebar-foreground/80'
                  }`}
                  data-testid={`link-mobile-${link.name.toLowerCase().replace(' ', '-')}`}
                >
                  {link.name}
                </Link>
              ))}
              <Button
                className="w-full mt-4"
                onClick={() => {
                  setIsOpen(false);
                  onInquiryClick?.();
                }}
                data-testid="button-inquiry-mobile"
              >
                Plan Your Trip
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
