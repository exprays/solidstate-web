'use client';

import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Copy, Check, Rocket } from 'lucide-react';
import { Button } from './ui/button';

export const Install = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (text: string, index: number) => {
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
node_id = "node-1"
listen_addr = "0.0.0.0:7000"
peers = [
  "node-2:7000",
  "node-3:7000"
]

[storage]
data_dir = "./data"
snapshot_interval = 1000

[rack]
max_message_size = 10485760  # 10MB
compression = true`,

    usage: `use solidstate::{Client, RackConfig};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    // Initialize client
    let client = Client::connect("localhost:7000").await?;

    // Write operation
    client.put("user:1234", b"John Doe").await?;

    // Read operation
    let value = client.get("user:1234").await?;
    println!("Value: {:?}", value);

    // Delete operation
    client.delete("user:1234").await?;

    Ok(())
}`,
  };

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

        {/* Installation Steps */}
        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="install" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 h-auto p-1 bg-muted">
              <TabsTrigger value="install" className="text-sm md:text-base py-3">
                Installation
              </TabsTrigger>
              <TabsTrigger value="config" className="text-sm md:text-base py-3">
                Configuration
              </TabsTrigger>
              <TabsTrigger value="usage" className="text-sm md:text-base py-3">
                Usage
              </TabsTrigger>
            </TabsList>

            {/* Install Tab */}
            <TabsContent value="install">
              <Card className="border-2 border-primary/20">
                <CardContent className="p-6 md:p-8">
                  <p className="text-sm text-muted-foreground mb-4">
                    Choose your preferred installation method:
                  </p>
                  <div className="relative">
                    <pre className="code-block rounded-lg p-4 overflow-x-auto text-sm text-foreground/80">
                      {codeSnippets.install}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(codeSnippets.install, 0)}
                      className="absolute top-4 right-4 flex items-center space-x-2 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-md transition-colors text-sm"
                    >
                      {copiedIndex === 0 ? (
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
                </CardContent>
              </Card>
            </TabsContent>

            {/* Config Tab */}
            <TabsContent value="config">
              <Card className="border-2 border-primary/20">
                <CardContent className="p-6 md:p-8">
                  <p className="text-sm text-muted-foreground mb-4">
                    Create a configuration file (config.toml):
                  </p>
                  <div className="relative">
                    <pre className="code-block rounded-lg p-4 overflow-x-auto text-sm text-foreground/80">
                      {codeSnippets.config}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(codeSnippets.config, 1)}
                      className="absolute top-4 right-4 flex items-center space-x-2 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-md transition-colors text-sm"
                    >
                      {copiedIndex === 1 ? (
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
                </CardContent>
              </Card>
            </TabsContent>

            {/* Usage Tab */}
            <TabsContent value="usage">
              <Card className="border-2 border-primary/20">
                <CardContent className="p-6 md:p-8">
                  <p className="text-sm text-muted-foreground mb-4">
                    Quick usage example in Rust:
                  </p>
                  <div className="relative">
                    <pre className="code-block rounded-lg p-4 overflow-x-auto text-sm text-foreground/80">
                      {codeSnippets.usage}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(codeSnippets.usage, 2)}
                      className="absolute top-4 right-4 flex items-center space-x-2 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-md transition-colors text-sm"
                    >
                      {copiedIndex === 2 ? (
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
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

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
