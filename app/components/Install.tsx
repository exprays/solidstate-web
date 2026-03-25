'use client';

import React from 'react';
import { Rocket, Cloud, Globe2, Database, Sparkles, BadgeCheck } from 'lucide-react';
import { Button } from './ui/button';
import { DottedMap } from './ui/dotted-map';

export const Install = () => {
  const markers = [
    { lat: 37.7749, lng: -122.4194, pulse: true, size: 0.7 },
    { lat: 40.7128, lng: -74.006, pulse: true, size: 0.7 },
    { lat: 51.5072, lng: -0.1276, pulse: true, size: 0.7 },
    { lat: 48.8566, lng: 2.3522, pulse: true, size: 0.7 },
    { lat: 28.6139, lng: 77.209, pulse: true, size: 0.7 },
    { lat: 35.6762, lng: 139.6503, pulse: true, size: 0.7 },
    { lat: -33.8688, lng: 151.2093, pulse: true, size: 0.7 },
  ];

  return (
    <section id="install" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
            <Rocket className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">
            Get Started in <span className="text-orange-500">Minutes</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Deploy globally with consensus-backed replication and edge-friendly reads.
          </p>
        </div>

        {/* Get Started in Minutes */}
        <div className="max-w-5xl mx-auto">

          <div className="w-full h-[260px] md:h-[340px]">
            <DottedMap
              className="text-foreground/35"
              dotColor="currentColor"
              markerColor="hsl(var(--primary))"
              markers={markers}
              pulse
            />
          </div>

          {/* Quick Start CTA */}
          <div className="mt-12 md:mt-16">
            <div className="relative overflow-hidden rounded-3xl border border-orange-400/40 bg-gradient-to-br from-orange-500 via-orange-500 to-orange-600 text-white">
              <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.32)_1px,transparent_1px)] [background-size:10px_10px]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.35),transparent_42%)]" />

              <div className="relative px-6 py-14 md:px-12 md:py-20 text-center">
                <div className="hidden md:block">
                  <div className="absolute left-8 top-10 rounded-2xl border border-white/35 bg-white/10 p-3 rotate-[-10deg]">
                    <Cloud className="w-5 h-5 text-white/90" />
                  </div>
                  <div className="absolute left-20 top-28 rounded-2xl border border-white/35 bg-white/10 p-3 rotate-[8deg]">
                    <Sparkles className="w-5 h-5 text-white/90" />
                  </div>
                  <div className="absolute right-12 top-14 rounded-2xl border border-white/35 bg-white/10 p-3 rotate-[12deg]">
                    <Globe2 className="w-5 h-5 text-white/90" />
                  </div>
                  <div className="absolute right-20 top-30 rounded-2xl border border-white/35 bg-white/10 p-3 rotate-[-14deg]">
                    <Database className="w-5 h-5 text-white/90" />
                  </div>
                </div>

                <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
                  Build without boundaries
                </h3>
                <p className="text-white/90 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed mb-10">
                  Join thousands of developers using SolidState globally. Start building for
                  free with low-latency reads and durable, consensus-backed storage.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    onClick={() => window.open('https://github.com', '_blank')}
                    className="rounded-full bg-white text-teal-400 hover:bg-white/50 px-8 py-6 text-lg font-semibold cursor-pointer"
                  >
                    Start building for free
                  </Button>
                  <Button
                    onClick={() => window.open('https://docs.example.com', '_blank')}
                    className="rounded-full border border-white/40 bg-white/15 text-white hover:bg-white/25 px-8 py-6 text-lg font-semibold cursor-pointer"
                  >
                    View docs
                  </Button>
                </div>
              </div>

              <div className="relative border-t border-white/20 bg-orange-600/60 overflow-hidden">
                <div className="cta-marquee-track px-4 py-3 text-sm md:text-base text-white/95 whitespace-nowrap">
                  <span className="cta-marquee-item">
                    <BadgeCheck className="w-4 h-4" /> Predictable pricing without surprises
                  </span>
                  <span className="cta-marquee-item">
                    <BadgeCheck className="w-4 h-4" /> Battle-tested infrastructure powering millions
                  </span>
                  <span className="cta-marquee-item">
                    <BadgeCheck className="w-4 h-4" /> Deploy globally with minimal latency
                  </span>
                  <span className="cta-marquee-item" aria-hidden="true">
                    <BadgeCheck className="w-4 h-4" /> Predictable pricing without surprises
                  </span>
                  <span className="cta-marquee-item" aria-hidden="true">
                    <BadgeCheck className="w-4 h-4" /> Battle-tested infrastructure powering millions
                  </span>
                  <span className="cta-marquee-item" aria-hidden="true">
                    <BadgeCheck className="w-4 h-4" /> Deploy globally with minimal latency
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
