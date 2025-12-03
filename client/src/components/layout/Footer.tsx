import { Link } from 'wouter';
import { Compass, Mail, Phone, MapPin } from 'lucide-react';
import { SiFacebook, SiInstagram, SiYoutube, SiX } from 'react-icons/si';

export default function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4" data-testid="link-footer-logo">
              <Compass className="h-8 w-8 text-primary" />
              <span className="font-serif text-xl font-bold">Silk Road Journeys</span>
            </Link>
            <p className="text-sidebar-foreground/70 text-sm leading-relaxed">
              Your trusted partner for authentic Central Asian adventures. Discover the magic of the ancient Silk Road with our expert-guided tours.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="p-2 rounded-md bg-sidebar-accent hover-elevate transition-colors"
                data-testid="link-social-facebook"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-md bg-sidebar-accent hover-elevate transition-colors"
                data-testid="link-social-instagram"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-md bg-sidebar-accent hover-elevate transition-colors"
                data-testid="link-social-youtube"
              >
                <SiYoutube className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-md bg-sidebar-accent hover-elevate transition-colors"
                data-testid="link-social-twitter"
              >
                <SiX className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {['Home', 'Destinations', 'Tours', 'About', 'Blog', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                    data-testid={`link-footer-${item.toLowerCase()}`}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Popular Destinations</h3>
            <ul className="space-y-2">
              {['Samarkand', 'Bukhara', 'Khiva', 'Tashkent', 'Chimgan Mountains', 'Fergana Valley'].map((item) => (
                <li key={item}>
                  <Link
                    href="/destinations"
                    className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                    data-testid={`link-footer-dest-${item.toLowerCase().replace(' ', '-')}`}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sidebar-foreground/70 text-sm">
                  123 Silk Road Avenue<br />Tashkent, Uzbekistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a
                  href="tel:+998901234567"
                  className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-phone"
                >
                  +998 90 123 45 67
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a
                  href="mailto:info@silkroadjourneys.com"
                  className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-email"
                >
                  info@silkroadjourneys.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sidebar-border mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sidebar-foreground/60 text-sm">
            2024 Silk Road Journeys. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sidebar-foreground/60 hover:text-primary text-sm transition-colors" data-testid="link-privacy">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sidebar-foreground/60 hover:text-primary text-sm transition-colors" data-testid="link-terms">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
