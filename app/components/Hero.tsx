'use client';

import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import PixelBlast from './PixelBlast';

export const Hero = () => {
  const [copied, setCopied] = useState(false);
  const dockerCommand = 'docker run -d -p 7000:7000 solidstate/solidstate:latest';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(dockerCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* PixelBlast Background */}
      <div className="absolute inset-0 z-0">
        <PixelBlast
          color="#60a5a7"
          variant="circle"
          pixelSize={4}
          patternScale={2}
          patternDensity={0.8}
          pixelSizeJitter={0.3}
          enableRipples={true}
          rippleIntensityScale={1.5}
          speed={0.3}
          edgeFade={0.4}
          transparent={true}
        />
      </div>

      {/* Overlay Gradient for Better Text Readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/60 via-background/40 to-background/60 pointer-events-none" />
      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-6xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-foreground mb-8 leading-none tracking-tight">
            SolidState
          </h1>

          {/* Subheading */}
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-muted-foreground mb-16 leading-tight max-w-4xl">
            Distributed key-value store with{' '}
            <span className="text-primary font-semibold">Raft consensus</span> and{' '}
            <span className="text-secondary font-semibold">RACK protocol</span>
          </p>

          {/* Paste Command */}
          <div className="max-w-2xl">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background/80 px-4 py-3 backdrop-blur-sm shadow-lg">
              <code className="font-mono text-sm sm:text-base text-foreground/90 break-all">
                {dockerCommand}
              </code>
              <button
                onClick={copyToClipboard}
                className="shrink-0 rounded-md p-2 text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors"
                aria-label="Copy install command"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Paste this in your terminal to start a node quickly.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mt-20 md:mt-24">
            {[
              { label: 'Uptime', value: '99.99%' },
              { label: 'Latency', value: '<5ms' },
              { label: 'Throughput', value: '100K+ ops/s' },
              { label: 'License', value: 'MIT' },
            ].map((stat, index) => (
              <div key={index} className="text-left">
                <div className="text-2xl md:text-3xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
