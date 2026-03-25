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

          {/* Docker Command Terminal */}
          <div className="max-w-4xl">
            <div className="code-block rounded-xl overflow-hidden shadow-2xl border-2 border-primary/30">
              <div className="flex items-center justify-between px-6 py-4 bg-foreground/5 border-b border-border">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-destructive"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-sm text-muted-foreground">Terminal</span>
                <div className="w-20"></div>
              </div>
              <div className="px-6 py-4 font-mono text-sm text-foreground/80 bg-black/30">
                <div className="flex items-center space-x-2">
                  <span className="text-primary">$</span>
                  <span className='text-gray-400'>{dockerCommand}</span>
                </div>
              </div>
              <div className="flex items-center justify-between px-6 py-3 border-t border-border bg-foreground/5">
                <span className="text-xs text-muted-foreground">Copy the command</span>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-md transition-colors text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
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
