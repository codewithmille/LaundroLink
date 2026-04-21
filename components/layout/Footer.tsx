"use client";

import React from 'react';
import Link from 'next/link';
import { WashingMachine, Mail, Phone, MapPin, Globe, Smartphone } from 'lucide-react';
import { usePathname } from 'next/navigation';

const Footer = () => {
  const pathname = usePathname();

  // Don't show footer on admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-foreground text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-primary p-2 rounded-xl">
                <WashingMachine className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">LaundroLink</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Professional laundry services delivered to your doorstep. We take care of your clothes so you can take care of your life.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors">
                <Mail className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors">
                <Globe className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 bg-white/5 rounded-lg hover:bg-primary transition-colors">
                <Smartphone className="h-5 w-5" />
              </Link>
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-primary">Quick Links</h3>
            <ul className="space-y-4 font-medium">
              <li><Link href="/#services" className="text-muted-foreground hover:text-white transition-colors">Aming Services</Link></li>
              <li><Link href="/book" className="text-muted-foreground hover:text-white transition-colors">Pa-Book Na</Link></li>
              <li><Link href="/#pricing" className="text-muted-foreground hover:text-white transition-colors">Tingnan ang Presyo</Link></li>
              <li><Link href="/#how-it-works" className="text-muted-foreground hover:text-white transition-colors">Paano 'to?</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-primary">Aming Serbisyo</h3>
            <ul className="space-y-4 font-medium">
              <li className="text-muted-foreground">Wash, Dry & Fold</li>
              <li className="text-muted-foreground">Premium Dry Clean</li>
              <li className="text-muted-foreground">Steam & Plantsa</li>
              <li className="text-muted-foreground">Mabilis na Delivery</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-primary">Kontakin Kami</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-muted-foreground font-medium">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Makati City, Philippines</span>
              </li>
              <li className="flex items-center space-x-3 text-muted-foreground font-medium">
                <Phone className="h-5 w-5 text-primary" />
                <span>+63 912 345 6789</span>
              </li>
              <li className="flex items-center space-x-3 text-muted-foreground font-medium">
                <Mail className="h-5 w-5 text-primary" />
                <span>hello@laundrolink.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-muted-foreground text-[10px] font-black uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} LaundroLink. Gawang Pinoy, Para sa Pinoy 🇵🇭</p>
          <div className="flex space-x-8">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
