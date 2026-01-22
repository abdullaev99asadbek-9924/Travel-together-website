import { Link } from 'wouter';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SiFacebook, SiInstagram, SiYoutube, SiX } from 'react-icons/si';
import { logoImage, companyInfo } from '@/data/mockData';

export default function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4" data-testid="link-footer-logo">
              <img 
                src={logoImage} 
                alt="Travel Together" 
                className="h-12 w-auto object-contain brightness-0 invert"
              />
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
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-privacy"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-terms"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/booking-terms"
                  className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-booking"
                >
                  Booking Terms
                </Link>
              </li>
              <li>
                <Link
                  href="/sustainability"
                  className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-sustainability"
                >
                  Sustainability Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sidebar-foreground/70 text-sm">
                  {companyInfo.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a
                  href={`tel:${companyInfo.contact.phone}`}
                  className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-phone"
                >
                  {companyInfo.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a
                  href={`mailto:${companyInfo.contact.email}`}
                  className="text-sidebar-foreground/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-email"
                >
                  {companyInfo.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sidebar-border mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sidebar-foreground/60 text-sm">
            Copyright © 2023–2026 Travel Together LLC. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-sidebar-foreground/60 hover:text-primary text-sm transition-colors" data-testid="link-privacy">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-sidebar-foreground/60 hover:text-primary text-sm transition-colors" data-testid="link-terms">
              Terms of Service
            </Link>
            <Link href="/booking-terms" className="text-sidebar-foreground/60 hover:text-primary text-sm transition-colors" data-testid="link-booking-terms">
              Booking Terms
            </Link>
            <Link href="/sustainability" className="text-sidebar-foreground/60 hover:text-primary text-sm transition-colors" data-testid="link-sustainability">
              Sustainability
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
