import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <h2 className="text-2xl font-headline font-bold text-primary">Biryani By Kilo</h2>
            <p className="text-sm">Authentic flavors sealed with tradition.</p>
            <div className="flex space-x-4">
              <Link href="#" className="text-card-foreground/70 hover:text-primary"><Instagram /></Link>
              <Link href="#" className="text-card-foreground/70 hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-card-foreground/70 hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-card-foreground/70 hover:text-primary"><Youtube /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-headline font-semibold tracking-wider uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#about" className="hover:text-primary">About Us</Link></li>
              <li><Link href="#menu" className="hover:text-primary">Menu</Link></li>
              <li><Link href="#" className="hover:text-primary">Our Story</Link></li>
              <li><Link href="#" className="hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary">Press</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="font-headline font-semibold tracking-wider uppercase">Support</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="#contact" className="hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary">Track Order</Link></li>
              <li><Link href="#faq" className="hover:text-primary">FAQs</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms & Conditions</Link></li>
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className="font-headline font-semibold tracking-wider uppercase">Download App</h3>
            <p className="mt-4 text-sm">Get our app for a seamless ordering experience.</p>
            <div className="mt-4 flex space-x-2">
                {/* Replace with actual app store images */}
                <div className="w-32 h-10 bg-muted rounded-md flex items-center justify-center text-xs">App Store</div>
                <div className="w-32 h-10 bg-muted rounded-md flex items-center justify-center text-xs">Google Play</div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-card-foreground/60">
          <p>&copy; {new Date().getFullYear()} Biryani By Kilo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
