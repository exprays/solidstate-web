'use client';

import React from 'react';
import { Database, Sparkle, FlameKindling, BookOpen, Mail } from 'lucide-react';
import Image from 'next/image';

export const Footer = () => {
  const footerLinks = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'How It Works', href: '#how-it-works' },
      { name: 'Installation', href: '#install' },
      { name: 'Roadmap', href: '#' },
    ],
    Resources: [
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' },
      { name: 'Examples', href: '#' },
      { name: 'Blog', href: '#' },
    ],
    Community: [
      { name: 'GitHub', href: 'https://github.com' },
      { name: 'Discord', href: '#' },
      { name: 'Twitter', href: '#' },
      { name: 'Contributing', href: '#' },
    ],
    Company: [
      { name: 'About', href: '#' },
      { name: 'Team', href: '#' },
      { name: 'License', href: '#' },
      { name: 'Contact', href: '#' },
    ],
  };

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.open(href, '_blank');
    }
  };

  return (
    <footer className="bg-card border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg">
                <Image src="/solidstate-logo.jpeg" alt="SolidState Logo" width={40} height={40} className='rounded-lg'/>
              </div>
              <span className="text-2xl font-bold text-foreground">SolidState</span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Distributed key-value store with Raft consensus and RACK serialization.
              Built for developers who demand reliability and performance.
            </p>
            <div className="flex items-center space-x-4">
              <a
                onClick={() => window.open('https://github.com', '_blank')}
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted/80 transition-colors cursor-pointer"
              >
                <Sparkle className="w-5 h-5" />
              </a>
              <a
                onClick={() => window.open('https://twitter.com', '_blank')}
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted/80 transition-colors cursor-pointer"
              >
                <FlameKindling className="w-5 h-5" />
              </a>
              <a
                onClick={() => window.open('mailto:contact@example.com', '_blank')}
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-muted/80 transition-colors cursor-pointer"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-foreground font-semibold mb-4 text-sm uppercase tracking-wider">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              © {new Date().getFullYear()} SolidState. Released under the MIT License.
            </p>
            <div className="flex items-center space-x-6">
              <a
                onClick={() => window.open('#', '_blank')}
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                onClick={() => window.open('#', '_blank')}
                className="text-muted-foreground hover:text-primary transition-colors text-sm"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
