'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Shield, Zap, Network, Lock, Gauge, FileCode } from 'lucide-react';

export const Features = () => {
  const features = [
    {
      icon: Network,
      title: 'Raft Consensus Algorithm',
      description:
        'Built on proven Raft consensus for leader election and log replication. Ensures strong consistency across distributed nodes with automatic failover.',
      gradient: 'from-primary/20 to-secondary/20',
    },
    {
      icon: FileCode,
      title: 'RACK Serialization Protocol',
      description:
        'Reliable Async Communication Kit (RACK) provides efficient binary serialization with zero-copy operations and optimized network throughput.',
      gradient: 'from-secondary/20 to-primary/20',
    },
    {
      icon: Zap,
      title: 'Lightning Fast Performance',
      description:
        'Sub-5ms read latency with 100K+ operations per second. In-memory caching layer with smart eviction policies for optimal performance.',
      gradient: 'from-primary/20 to-secondary/20',
    },
    {
      icon: Shield,
      title: 'Fault Tolerant Architecture',
      description:
        'Automatic recovery from node failures. Continues operating even when minority nodes are down. No single point of failure.',
      gradient: 'from-secondary/20 to-primary/20',
    },
    {
      icon: Lock,
      title: 'Strong Consistency Guarantees',
      description:
        'Linearizable reads and writes ensure your data is always consistent. Perfect for financial systems and critical applications.',
      gradient: 'from-primary/20 to-secondary/20',
    },
    {
      icon: Gauge,
      title: 'Horizontal Scalability',
      description:
        'Add nodes dynamically without downtime. Automatic rebalancing and cluster membership management built-in.',
      gradient: 'from-secondary/20 to-primary/20',
    },
  ];

  return (
    <section id="features" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">
            Built for <span className="text-orange-500">Production Scale</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Enterprise-grade features designed for developers who demand reliability,
            performance, and consistency in distributed systems.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden transition-all hover:shadow-lg"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>
                <CardHeader className="relative z-10">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 md:mt-20">
          <p className="text-lg text-muted-foreground mb-4">
            Ready to experience fault-tolerant storage?
          </p>
          <button
            onClick={() => document.getElementById('install')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-primary font-semibold hover:underline text-lg"
          >
            Start Building →
          </button>
        </div>
      </div>
    </section>
  );
};
