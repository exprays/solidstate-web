# SolidState Landing Page - Complete Code

## Table of Contents

1. [App.js](#appjs)
2. [Components](#components)
   - [Header.jsx](#headerjsx)
   - [Hero.jsx](#herojsx)
   - [Features.jsx](#featuresjsx)
   - [HowItWorks.jsx](#howitworksjsx)
   - [Install.jsx](#installjsx)
   - [Footer.jsx](#footerjsx)
3. [Styling](#styling)
   - [App.css](#appcss)
   - [index.css](#indexcss)
4. [Configuration](#configuration)
   - [tailwind.config.js](#tailwindconfigjs)

---

## App.js

```jsx
import React from \"react\";
import \"@/App.css\";
import { Header } from \"@/components/Header\";
import { Hero } from \"@/components/Hero\";
import { Features } from \"@/components/Features\";
import { HowItWorks } from \"@/components/HowItWorks\";
import { Install } from \"@/components/Install\";
import { Footer } from \"@/components/Footer\";

function App() {
  return (
    <div className=\"App\">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Install />
      <Footer />
    </div>
  );
}

export default App;
```

---

## Components

### Header.jsx

```jsx
import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Database, Menu, X } from 'lucide-react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className=\"container mx-auto px-4 sm:px-6 lg:px-8\">
        <div className=\"flex items-center justify-between h-16 md:h-20\">
          {/* Logo */}
          <div className=\"flex items-center space-x-3 cursor-pointer\" onClick={() => scrollToSection('hero')}>
            <div className=\"w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg\">
              <Database className=\"w-6 h-6 text-primary-foreground\" />
            </div>
            <span className=\"text-xl md:text-2xl font-bold text-foreground\">
              SolidState
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className=\"hidden md:flex items-center space-x-8\">
            <button
              onClick={() => scrollToSection('features')}
              className=\"text-foreground/80 hover:text-primary font-medium transition-colors\"
            >
              Features
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className=\"text-foreground/80 hover:text-primary font-medium transition-colors\"
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection('install')}
              className=\"text-foreground/80 hover:text-primary font-medium transition-colors\"
            >
              Install
            </button>
            <Button
              onClick={() => window.open('https://github.com', '_blank')}
              className=\"bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg\"
            >
              Get Started
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className=\"md:hidden p-2 text-foreground hover:text-primary transition-colors\"
          >
            {mobileMenuOpen ? (
              <X className=\"w-6 h-6\" />
            ) : (
              <Menu className=\"w-6 h-6\" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className=\"md:hidden pb-4 animate-fade-in\">
            <nav className=\"flex flex-col space-y-3\">
              <button
                onClick={() => scrollToSection('features')}
                className=\"text-left px-4 py-2 text-foreground/80 hover:text-primary hover:bg-muted rounded-lg transition-colors\"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className=\"text-left px-4 py-2 text-foreground/80 hover:text-primary hover:bg-muted rounded-lg transition-colors\"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('install')}
                className=\"text-left px-4 py-2 text-foreground/80 hover:text-primary hover:bg-muted rounded-lg transition-colors\"
              >
                Install
              </button>
              <Button
                onClick={() => window.open('https://github.com', '_blank')}
                className=\"bg-primary hover:bg-primary/90 text-primary-foreground mx-4\"
              >
                Get Started
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
```

---

### Hero.jsx

```jsx
import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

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
      id=\"hero\"
      className=\"relative min-h-screen flex items-center justify-center bg-background\"
    >
      <div className=\"container mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40\">
        <div className=\"max-w-6xl mx-auto\">
          {/* Main Heading */}
          <h1 className=\"text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-foreground mb-8 leading-none tracking-tight\">
            SolidState
          </h1>

          {/* Subheading */}
          <p className=\"text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-muted-foreground mb-16 leading-tight max-w-4xl\">
            Distributed key-value store with{' '}
            <span className=\"text-primary font-semibold\">Raft consensus</span> and{' '}
            <span className=\"text-secondary font-semibold\">RACK protocol</span>
          </p>

          {/* Docker Command Terminal */}
          <div className=\"max-w-4xl\">
            <div className=\"code-block rounded-xl overflow-hidden shadow-2xl border-2 border-primary/30\">
              <div className=\"flex items-center justify-between px-6 py-4 bg-foreground/5 border-b border-border\">
                <div className=\"flex items-center space-x-2\">
                  <div className=\"w-3 h-3 rounded-full bg-red-500\"></div>
                  <div className=\"w-3 h-3 rounded-full bg-yellow-500\"></div>
                  <div className=\"w-3 h-3 rounded-full bg-green-500\"></div>
                  <span className=\"ml-4 text-sm text-muted-foreground font-medium\">
                    Quick Start
                  </span>
                </div>
                <button
                  onClick={copyToClipboard}
                  className=\"flex items-center space-x-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors\"
                >
                  {copied ? (
                    <>
                      <Check className=\"w-4 h-4\" />
                      <span className=\"text-sm font-medium\">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className=\"w-4 h-4\" />
                      <span className=\"text-sm font-medium\">Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div className=\"px-6 py-8 bg-[#1a1b1e]\">
                <code className=\"text-lg md:text-xl lg:text-2xl text-white/90 font-mono break-all\">
                  {dockerCommand}
                </code>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className=\"grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 mt-20 md:mt-24\">
            {[
              { label: 'Uptime', value: '99.99%' },
              { label: 'Throughput', value: '100K ops/s' },
              { label: 'Latency', value: '<5ms' },
              { label: 'License', value: 'MIT' },
            ].map((stat, index) => (
              <div key={index} className=\"text-left\">
                <div className=\"text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-2\">
                  {stat.value}
                </div>
                <div className=\"text-sm md:text-base text-muted-foreground uppercase tracking-wider\">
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
```

---

### Features.jsx

```jsx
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
    <section id=\"features\" className=\"py-20 md:py-32 bg-background\">
      <div className=\"container mx-auto px-4 sm:px-6 lg:px-8\">
        {/* Section Header */}
        <div className=\"text-center mb-16 md:mb-20\">
          <h2 className=\"text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6\">
            Built for <span className=\"gradient-text\">Production Scale</span>
          </h2>
          <p className=\"text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed\">
            Enterprise-grade features designed for developers who demand reliability,
            performance, and consistency in distributed systems.
          </p>
        </div>

        {/* Features Grid */}
        <div className=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8\">
          {features.map((feature, index) => (
            <Card
              key={index}
              className=\"feature-card border-2 hover:border-primary/50 bg-card overflow-hidden group\"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

              <CardHeader className=\"relative z-10\">
                <div className=\"w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors\">
                  <feature.icon className=\"w-7 h-7 text-primary\" />
                </div>
                <CardTitle className=\"text-xl md:text-2xl mb-2 text-foreground\">
                  {feature.title}
                </CardTitle>
              </CardHeader>

              <CardContent className=\"relative z-10\">
                <CardDescription className=\"text-base text-muted-foreground leading-relaxed\">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className=\"text-center mt-16 md:mt-20\">
          <p className=\"text-lg text-muted-foreground mb-4\">
            Ready to experience fault-tolerant storage?
          </p>
          <button
            onClick={() => document.getElementById('install')?.scrollIntoView({ behavior: 'smooth' })}
            className=\"text-primary font-semibold hover:underline text-lg\"
          >
            Start Building →
          </button>
        </div>
      </div>
    </section>
  );
};
```

---

### HowItWorks.jsx

```jsx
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
    <section id=\"how-it-works\" className=\"py-20 md:py-32 bg-muted/30\">
      <div className=\"container mx-auto px-4 sm:px-6 lg:px-8\">
        {/* Section Header */}
        <div className=\"text-center mb-16 md:mb-20\">
          <h2 className=\"text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6\">
            How <span className=\"gradient-text\">SolidState</span> Works
          </h2>
          <p className=\"text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed\">
            Understand the consensus-driven architecture that powers fault-tolerant,
            strongly consistent distributed storage.
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className=\"max-w-6xl mx-auto mb-16 md:mb-20\">
          <div className=\"relative\">
            {/* Connection Lines - Hidden on mobile */}
            <div className=\"hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-30 transform -translate-y-1/2\"></div>

            {/* Steps */}
            <div className=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10\">
              {steps.map((step, index) => (
                <Card
                  key={index}
                  className=\"feature-card border-2 hover:border-primary/50 bg-card overflow-hidden group\"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <CardContent className=\"p-6 md:p-8\">
                    {/* Step Number */}
                    <div className=\"text-6xl font-bold text-primary/10 mb-4 group-hover:text-primary/20 transition-colors\">
                      {step.step}
                    </div>

                    {/* Icon */}
                    <div className=\"w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors\">
                      <step.icon className=\"w-6 h-6 text-primary\" />
                    </div>

                    {/* Title */}
                    <h3 className=\"text-xl font-bold text-foreground mb-3\">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className=\"text-muted-foreground leading-relaxed text-sm md:text-base\">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Details */}
        <div className=\"max-w-4xl mx-auto\">
          <Card className=\"bg-card border-2 border-primary/20 overflow-hidden\">
            <CardContent className=\"p-8 md:p-12\">
              <h3 className=\"text-2xl md:text-3xl font-bold text-foreground mb-6\">
                The RACK Advantage
              </h3>
              <div className=\"space-y-4 text-muted-foreground leading-relaxed\">
                <p className=\"text-base md:text-lg\">
                  <strong className=\"text-foreground\">Reliable Async Communication Kit (RACK)</strong> is
                  SolidState's custom serialization protocol designed specifically for distributed
                  systems. Unlike traditional serialization formats:
                </p>
                <ul className=\"space-y-3 ml-6 list-disc text-base md:text-lg\">
                  <li>
                    <strong className=\"text-foreground\">Zero-copy operations:</strong> Minimize
                    memory allocations and CPU overhead during message encoding/decoding
                  </li>
                  <li>
                    <strong className=\"text-foreground\">Async-first design:</strong> Built for
                    non-blocking I/O with Tokio runtime integration
                  </li>
                  <li>
                    <strong className=\"text-foreground\">Compact binary format:</strong> 40% smaller
                    payloads compared to JSON, reducing network bandwidth
                  </li>
                  <li>
                    <strong className=\"text-foreground\">Type-safe schemas:</strong> Compile-time
                    validation prevents serialization bugs in production
                  </li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
```

---

### Install.jsx

```jsx
import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Copy, Check, Terminal, Rocket } from 'lucide-react';
import { Button } from './ui/button';

export const Install = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const codeSnippets = {
    install: `# Install via cargo
cargo install solidstate

# Or build from source
git clone https://github.com/your-org/solidstate
cd solidstate
cargo build --release`,

    config: `# config.toml
[cluster]
node_id = \"node-1\"
listen_addr = \"0.0.0.0:7000\"
peers = [
  \"node-2:7000\",
  \"node-3:7000\"
]

[storage]
data_dir = \"./data\"
snapshot_interval = 1000

[rack]
max_message_size = 10485760  # 10MB
compression = true`,

    usage: `use solidstate::{Client, RackConfig};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    // Initialize client
    let client = Client::connect(\"localhost:7000\").await?;

    // Write operation
    client.put(\"user:1234\", b\"John Doe\").await?;

    // Read operation
    let value = client.get(\"user:1234\").await?;
    println!(\"Value: {:?}\", value);

    // Delete operation
    client.delete(\"user:1234\").await?;

    Ok(())
}`,
  };

  return (
    <section id=\"install\" className=\"py-20 md:py-32 bg-background\">
      <div className=\"container mx-auto px-4 sm:px-6 lg:px-8\">
        {/* Section Header */}
        <div className=\"text-center mb-16 md:mb-20\">
          <div className=\"inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6\">
            <Rocket className=\"w-8 h-8 text-primary\" />
          </div>
          <h2 className=\"text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 md:mb-6\">
            Get Started in <span className=\"gradient-text\">Minutes</span>
          </h2>
          <p className=\"text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed\">
            Deploy a production-ready distributed key-value store with just a few commands.
            No complex setup required.
          </p>
        </div>

        {/* Installation Steps */}
        <div className=\"max-w-5xl mx-auto\">
          <Tabs defaultValue=\"install\" className=\"w-full\">
            <TabsList className=\"grid w-full grid-cols-3 mb-8 h-auto p-1 bg-muted\">
              <TabsTrigger value=\"install\" className=\"text-sm md:text-base py-3\">
                <Terminal className=\"w-4 h-4 mr-2\" />
                Install
              </TabsTrigger>
              <TabsTrigger value=\"config\" className=\"text-sm md:text-base py-3\">
                Configure
              </TabsTrigger>
              <TabsTrigger value=\"usage\" className=\"text-sm md:text-base py-3\">
                Usage
              </TabsTrigger>
            </TabsList>

            {/* Install Tab */}
            <TabsContent value=\"install\">
              <Card className=\"border-2 border-primary/20\">
                <CardContent className=\"p-0\">
                  <div className=\"code-block rounded-lg overflow-hidden\">
                    <div className=\"flex items-center justify-between px-6 py-4 border-b border-white/10\">
                      <div className=\"flex items-center space-x-2\">
                        <div className=\"w-3 h-3 rounded-full bg-red-500\"></div>
                        <div className=\"w-3 h-3 rounded-full bg-yellow-500\"></div>
                        <div className=\"w-3 h-3 rounded-full bg-green-500\"></div>
                      </div>
                      <button
                        onClick={() => copyToClipboard(codeSnippets.install, 0)}
                        className=\"text-white/60 hover:text-white transition-colors\"
                      >
                        {copiedIndex === 0 ? (
                          <Check className=\"w-5 h-5 text-green-400\" />
                        ) : (
                          <Copy className=\"w-5 h-5\" />
                        )}
                      </button>
                    </div>
                    <pre className=\"px-6 py-6 overflow-x-auto\">
                      <code className=\"text-white/90 text-sm md:text-base\">
                        {codeSnippets.install}
                      </code>
                    </pre>
                  </div>
                </CardContent>
              </Card>
              <div className=\"mt-6 p-6 bg-muted/50 rounded-lg border border-border\">
                <p className=\"text-muted-foreground\">
                  <strong className=\"text-foreground\">Requirements:</strong> Rust 1.70+ and Cargo installed.
                  For installation instructions, visit{' '}
                  <a href=\"https://rustup.rs\" className=\"text-primary hover:underline\" target=\"_blank\" rel=\"noopener noreferrer\">
                    rustup.rs
                  </a>
                </p>
              </div>
            </TabsContent>

            {/* Config Tab */}
            <TabsContent value=\"config\">
              <Card className=\"border-2 border-primary/20\">
                <CardContent className=\"p-0\">
                  <div className=\"code-block rounded-lg overflow-hidden\">
                    <div className=\"flex items-center justify-between px-6 py-4 border-b border-white/10\">
                      <div className=\"flex items-center space-x-2\">
                        <div className=\"w-3 h-3 rounded-full bg-red-500\"></div>
                        <div className=\"w-3 h-3 rounded-full bg-yellow-500\"></div>
                        <div className=\"w-3 h-3 rounded-full bg-green-500\"></div>
                      </div>
                      <button
                        onClick={() => copyToClipboard(codeSnippets.config, 1)}
                        className=\"text-white/60 hover:text-white transition-colors\"
                      >
                        {copiedIndex === 1 ? (
                          <Check className=\"w-5 h-5 text-green-400\" />
                        ) : (
                          <Copy className=\"w-5 h-5\" />
                        )}
                      </button>
                    </div>
                    <pre className=\"px-6 py-6 overflow-x-auto\">
                      <code className=\"text-white/90 text-sm md:text-base\">
                        {codeSnippets.config}
                      </code>
                    </pre>
                  </div>
                </CardContent>
              </Card>
              <div className=\"mt-6 p-6 bg-muted/50 rounded-lg border border-border\">
                <p className=\"text-muted-foreground\">
                  <strong className=\"text-foreground\">Cluster Setup:</strong> Each node needs a unique
                  node_id and must list other cluster peers. Start with 3 or 5 nodes for optimal fault tolerance.
                </p>
              </div>
            </TabsContent>

            {/* Usage Tab */}
            <TabsContent value=\"usage\">
              <Card className=\"border-2 border-primary/20\">
                <CardContent className=\"p-0\">
                  <div className=\"code-block rounded-lg overflow-hidden\">
                    <div className=\"flex items-center justify-between px-6 py-4 border-b border-white/10\">
                      <div className=\"flex items-center space-x-2\">
                        <div className=\"w-3 h-3 rounded-full bg-red-500\"></div>
                        <div className=\"w-3 h-3 rounded-full bg-yellow-500\"></div>
                        <div className=\"w-3 h-3 rounded-full bg-green-500\"></div>
                      </div>
                      <button
                        onClick={() => copyToClipboard(codeSnippets.usage, 2)}
                        className=\"text-white/60 hover:text-white transition-colors\"
                      >
                        {copiedIndex === 2 ? (
                          <Check className=\"w-5 h-5 text-green-400\" />
                        ) : (
                          <Copy className=\"w-5 h-5\" />
                        )}
                      </button>
                    </div>
                    <pre className=\"px-6 py-6 overflow-x-auto\">
                      <code className=\"text-white/90 text-sm md:text-base\">
                        {codeSnippets.usage}
                      </code>
                    </pre>
                  </div>
                </CardContent>
              </Card>
              <div className=\"mt-6 p-6 bg-muted/50 rounded-lg border border-border\">
                <p className=\"text-muted-foreground\">
                  <strong className=\"text-foreground\">API Reference:</strong> The client provides async
                  methods for all CRUD operations. Check the{' '}
                  <a href=\"#\" className=\"text-primary hover:underline\">
                    full documentation
                  </a>{' '}
                  for advanced features like transactions and batch operations.
                </p>
              </div>
            </TabsContent>
          </Tabs>

          {/* Quick Start CTA */}
          <div className=\"mt-12 md:mt-16 text-center\">
            <Card className=\"bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/20\">
              <CardContent className=\"p-8 md:p-12\">
                <h3 className=\"text-2xl md:text-3xl font-bold text-foreground mb-4\">
                  Ready to Build?
                </h3>
                <p className=\"text-muted-foreground mb-6 text-base md:text-lg max-w-2xl mx-auto\">
                  Join developers building fault-tolerant applications with SolidState.
                  Star us on GitHub and contribute to the future of distributed storage.
                </p>
                <div className=\"flex flex-col sm:flex-row items-center justify-center gap-4\">
                  <Button
                    onClick={() => window.open('https://github.com', '_blank')}
                    size=\"lg\"
                    className=\"bg-primary hover:bg-primary/90 text-primary-foreground px-8\"
                  >
                    View on GitHub
                  </Button>
                  <Button
                    onClick={() => window.open('#', '_blank')}
                    size=\"lg\"
                    variant=\"outline\"
                    className=\"border-2 px-8\"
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
```

---

### Footer.jsx

```jsx
import React from 'react';
import { Database, Github, Twitter, BookOpen, Mail } from 'lucide-react';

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

  const scrollToSection = (href) => {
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
    <footer className=\"bg-card border-t border-border pt-16 pb-8\">
      <div className=\"container mx-auto px-4 sm:px-6 lg:px-8\">
        {/* Main Footer Content */}
        <div className=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 md:gap-12 mb-12\">
          {/* Brand Column */}
          <div className=\"lg:col-span-2\">
            <div className=\"flex items-center space-x-3 mb-4\">
              <div className=\"w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg\">
                <Database className=\"w-6 h-6 text-primary-foreground\" />
              </div>
              <span className=\"text-2xl font-bold text-foreground\">SolidState</span>
            </div>
            <p className=\"text-muted-foreground mb-6 leading-relaxed\">
              Distributed key-value store with Raft consensus and RACK serialization.
              Built for developers who demand reliability and performance.
            </p>
            <div className=\"flex items-center space-x-4\">
              <a
                href=\"https://github.com\"
                target=\"_blank\"
                rel=\"noopener noreferrer\"
                className=\"w-10 h-10 bg-muted hover:bg-primary/10 rounded-lg flex items-center justify-center transition-colors group\"
              >
                <Github className=\"w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors\" />
              </a>
              <a
                href=\"#\"
                target=\"_blank\"
                rel=\"noopener noreferrer\"
                className=\"w-10 h-10 bg-muted hover:bg-primary/10 rounded-lg flex items-center justify-center transition-colors group\"
              >
                <Twitter className=\"w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors\" />
              </a>
              <a
                href=\"#\"
                target=\"_blank\"
                rel=\"noopener noreferrer\"
                className=\"w-10 h-10 bg-muted hover:bg-primary/10 rounded-lg flex items-center justify-center transition-colors group\"
              >
                <BookOpen className=\"w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors\" />
              </a>
              <a
                href=\"#\"
                className=\"w-10 h-10 bg-muted hover:bg-primary/10 rounded-lg flex items-center justify-center transition-colors group\"
              >
                <Mail className=\"w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors\" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className=\"text-foreground font-semibold mb-4 text-sm uppercase tracking-wider\">
                {category}
              </h3>
              <ul className=\"space-y-3\">
                {links.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className=\"text-muted-foreground hover:text-primary transition-colors text-sm\"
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
        <div className=\"pt-8 border-t border-border\">
          <div className=\"flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0\">
            <p className=\"text-muted-foreground text-sm text-center md:text-left\">
              © {new Date().getFullYear()} SolidState. Released under the MIT License.
            </p>
            <div className=\"flex items-center space-x-6\">
              <a
                href=\"#\"
                className=\"text-muted-foreground hover:text-primary transition-colors text-sm\"
              >
                Privacy Policy
              </a>
              <a
                href=\"#\"
                className=\"text-muted-foreground hover:text-primary transition-colors text-sm\"
              >
                Terms of Service
              </a>
              <a
                href=\"#\"
                className=\"text-muted-foreground hover:text-primary transition-colors text-sm\"
              >
                Code of Conduct
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
```

---

## Styling

### App.css

```css
/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Hero gradient overlay */
.hero-gradient {
  background: linear-gradient(
    135deg,
    rgba(24, 95, 105, 0.92) 0%,
    rgba(237, 100, 30, 0.88) 100%
  );
}

/* Glass morphism effect */
.glass-effect {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

/* Code block styling */
.code-block {
  background: rgba(20, 20, 22, 0.95);
  border: 1px solid rgba(237, 100, 30, 0.3);
  font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
}

/* Smooth transitions for interactive elements */
button,
a {
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

button:hover,
a:hover {
  transform: translateY(-2px);
}

/* Feature card hover effect */
.feature-card {
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

/* Fade-in animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeInUp 0.8s ease-out forwards;
}

/* Gradient text */
.gradient-text {
  background: linear-gradient(135deg, #ed641e 0%, #185f69 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

---

### index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"Roboto\", \"Oxygen\",
        \"Ubuntu\", \"Cantarell\", \"Fira Sans\", \"Droid Sans\", \"Helvetica Neue\",
        sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, \"Courier New\", monospace;
}

@layer base {
  :root {
    --background: 43 45% 96%;
    --foreground: 20 14% 12%;
    --card: 0 0% 100%;
    --card-foreground: 20 14% 12%;
    --popover: 0 0% 100%;
    --popover-foreground: 20 14% 12%;
    --primary: 24 95% 53%;
    --primary-foreground: 43 45% 96%;
    --secondary: 181 44% 48%;
    --secondary-foreground: 43 45% 96%;
    --muted: 43 20% 88%;
    --muted-foreground: 20 14% 35%;
    --accent: 24 95% 53%;
    --accent-foreground: 43 45% 96%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 43 20% 85%;
    --input: 43 20% 85%;
    --ring: 24 95% 53%;
    --radius: 0.5rem;
  }
  .dark {
    --background: 20 14% 12%;
    --foreground: 43 45% 96%;
    --card: 20 14% 15%;
    --card-foreground: 43 45% 96%;
    --popover: 20 14% 15%;
    --popover-foreground: 43 45% 96%;
    --primary: 24 95% 53%;
    --primary-foreground: 43 45% 96%;
    --secondary: 181 44% 48%;
    --secondary-foreground: 43 45% 96%;
    --muted: 20 14% 25%;
    --muted-foreground: 43 20% 65%;
    --accent: 24 95% 53%;
    --accent-foreground: 43 45% 96%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 20 14% 25%;
    --input: 20 14% 25%;
    --ring: 24 95% 53%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Hero gradient overlay */
.hero-gradient {
  background: linear-gradient(
    135deg,
    rgba(24, 95, 105, 0.92) 0%,
    rgba(237, 100, 30, 0.88) 100%
  );
}

/* Glass morphism effect */
.glass-effect {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.12);
}

/* Code block styling */
.code-block {
  background: rgba(20, 20, 22, 0.95);
  border: 1px solid rgba(237, 100, 30, 0.3);
  font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
}

/* Smooth transitions for interactive elements */
button,
a {
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

button:hover,
a:hover {
  transform: translateY(-2px);
}

/* Feature card hover effect */
.feature-card {
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

/* Fade-in animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeInUp 0.8s ease-out forwards;
}

/* Gradient text */
.gradient-text {
  background: linear-gradient(135deg, #ed641e 0%, #185f69 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

---

## Configuration

### tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: [\"class\"],
    content: [
        \"./src/**/*.{js,jsx,ts,tsx}\",
        \"./public/index.html\"
    ],
    theme: {
        extend: {
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            colors: {
                background: 'hsl(var(--background))',
                foreground: 'hsl(var(--foreground))',
                card: {
                    DEFAULT: 'hsl(var(--card))',
                    foreground: 'hsl(var(--card-foreground))'
                },
                popover: {
                    DEFAULT: 'hsl(var(--popover))',
                    foreground: 'hsl(var(--popover-foreground))'
                },
                primary: {
                    DEFAULT: 'hsl(var(--primary))',
                    foreground: 'hsl(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'hsl(var(--secondary))',
                    foreground: 'hsl(var(--secondary-foreground))'
                },
                muted: {
                    DEFAULT: 'hsl(var(--muted))',
                    foreground: 'hsl(var(--muted-foreground))'
                },
                accent: {
                    DEFAULT: 'hsl(var(--accent))',
                    foreground: 'hsl(var(--accent-foreground))'
                },
                destructive: {
                    DEFAULT: 'hsl(var(--destructive))',
                    foreground: 'hsl(var(--destructive-foreground))'
                },
                border: 'hsl(var(--border))',
                input: 'hsl(var(--input))',
                ring: 'hsl(var(--ring))',
                chart: {
                    '1': 'hsl(var(--chart-1))',
                    '2': 'hsl(var(--chart-2))',
                    '3': 'hsl(var(--chart-3))',
                    '4': 'hsl(var(--chart-4))',
                    '5': 'hsl(var(--chart-5))'
                }
            },
            keyframes: {
                'accordion-down': {
                    from: {
                        height: '0'
                    },
                    to: {
                        height: 'var(--radix-accordion-content-height)'
                    }
                },
                'accordion-up': {
                    from: {
                        height: 'var(--radix-accordion-content-height)'
                    },
                    to: {
                        height: '0'
                    }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out'
            }
        }
    },
    plugins: [require(\"tailwindcss-animate\")],
};
```

---

## Color Scheme

**Primary (Orange):** `hsl(24, 95%, 53%)` - #ed641e  
**Secondary (Teal):** `hsl(181, 44%, 48%)` - #3ca6ad  
**Background (Beige):** `hsl(43, 45%, 96%)` - #f8f6f1  
**Foreground (Dark Brown):** `hsl(20, 14%, 12%)` - #1b1714

---

## Key Features

- ✅ Minimal, text-focused hero with giant typography
- ✅ Docker command terminal with copy functionality
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Orange/teal/beige color scheme
- ✅ Smooth scroll navigation
- ✅ Feature cards with hover effects
- ✅ 4-step \"How It Works\" process
- ✅ Tabbed installation guide
- ✅ Comprehensive footer
- ✅ No emoji icons (lucide-react only)
- ✅ shadcn/ui components

---

## Installation

```bash
# Install dependencies
cd frontend
yarn install

# Start development server
yarn start

# Build for production
yarn build
```

---

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/           # shadcn/ui components
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Features.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── Install.jsx
│   │   └── Footer.jsx
│   ├── App.js
│   ├── App.css
│   └── index.css
├── tailwind.config.js
└── package.json
```

---

**Built with React, Tailwind CSS, and shadcn/ui**
"
Observation: Create successful: /app/SOLIDSTATE_CODE.md
