'use client';

import React from 'react';
import { Card, CardContent } from './ui/card';
import { Database, GitBranch, RefreshCw, CheckCircle } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      icon: Database,
      step: '01',
      title: 'Client Request',
      description:
        'Client sends a write request to any node in the cluster. The request is serialized using RACK protocol for optimal network efficiency.',
    },
    {
      icon: GitBranch,
      step: '02',
      title: 'Leader Election',
      description:
        'Raft ensures a single leader is elected. The leader receives the request and appends it to its log, ready for replication across the cluster.',
    },
    {
      icon: RefreshCw,
      step: '03',
      title: 'Log Replication',
      description:
        'Leader replicates the log entry to follower nodes. Once a majority acknowledges receipt, the entry is considered committed.',
    },
    {
      icon: CheckCircle,
      step: '04',
      title: 'Consistency Guarantee',
      description:
        'Committed entries are applied to the state machine. All nodes eventually converge to the same state, ensuring strong consistency.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6">
            How <span className="gradient-text">SolidState</span> Works
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Understand the consensus-driven architecture that powers fault-tolerant,
            strongly consistent distributed storage.
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className="max-w-6xl mx-auto mb-16 md:mb-20">
          <div className="relative">
            {/* Connection Lines - Hidden on mobile */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-30 transform -translate-y-1/2"></div>

            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10">
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <Card
                    key={index}
                    className="bg-card border-2 border-primary/20 relative overflow-hidden"
                  >
                    <CardContent className="p-6 pt-4">
                      <div className="absolute top-4 right-4 text-4xl font-bold text-primary/10">
                        {step.step}
                      </div>
                      <div className="mb-4 mt-1 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-card border-2 border-primary/20 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
                Technical Architecture
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">Raft Consensus</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Leader election with automatic failover</li>
                    <li>• Log replication for consistency</li>
                    <li>• Membership changes without downtime</li>
                    <li>• Partition tolerance</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-3">RACK Protocol</h4>
                  <ul className="space-y-2 text-muted-foreground text-sm">
                    <li>• Binary serialization format</li>
                    <li>• Zero-copy operations</li>
                    <li>• Optional compression</li>
                    <li>• Message framing & error handling</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
