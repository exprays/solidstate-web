'use client';

import React from 'react';
import { Card, CardContent } from './ui/card';
import { Rocket } from 'lucide-react';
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
            Get Started in <span className="gradient-text">Minutes</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Deploy a production-ready distributed key-value store with just a few commands.
            No complex setup required.
          </p>
        </div>

        {/* Get Started in Minutes */}
        <div className="max-w-5xl mx-auto">
          <p className="text-sm md:text-base text-muted-foreground mb-6 text-center">
            Deploy globally with consensus-backed replication and edge-friendly reads.
          </p>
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
          <div className="mt-12 md:mt-16 text-center">
            <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/20">
              <CardContent className="p-8 md:p-12">
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Ready to get started?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Join thousands of developers using SolidState for reliable, fault-tolerant distributed storage.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    onClick={() => window.open('https://github.com', '_blank')}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    View on GitHub
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => window.open('https://docs.example.com', '_blank')}
                  >
                    Read Documentation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
