import { Button } from "@/components/ui/button";
import { ChevronDown, Copy, ExternalLink, Zap } from "lucide-react";
import { useState } from "react";

/* DESIGN PHILOSOPHY: Cyberpunk Futuristik
   - Dark navy background dengan neon cyan/magenta accents
   - Asymmetric layouts dengan diagonal cuts
   - Animated neural network visualization
   - Terminal-style typography
   - Pulsing status indicators
*/

const CONTRACT_ADDRESS = "0x167eD245272CA925B828979e9Aec3D3b6cbd66C3";

export default function Home() {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Grid Background */}
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-30" />

      {/* Navigation */}
      <nav className="relative z-50 border-b border-neon-cyan border-opacity-20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold glow-cyan font-mono">◎ ANTONIX</div>
          <div className="flex gap-8 items-center text-sm uppercase tracking-wider hidden md:flex">
            <a href="#about" className="hover:text-neon-cyan transition-colors">About</a>
            <a href="#market" className="hover:text-neon-cyan transition-colors">Market</a>
            <a href="#token" className="hover:text-neon-cyan transition-colors">Token</a>
            <a href="#roadmap" className="hover:text-neon-cyan transition-colors">Roadmap</a>
          </div>
          <button className="btn-neon">Buy $ANTX</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="text-sm uppercase tracking-widest text-neon-cyan font-mono">
                  🚀 Now Live on Virtual Protocol
                </div>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  <span className="glow-cyan">Antonix</span>
                </h1>
                <p className="text-xl text-gray-300 font-mono">
                  Autonomous AI Intelligence on Base
                </p>
              </div>

              <p className="text-lg text-gray-400 leading-relaxed max-w-md">
                Antonix AI agent operates 24/7, executing DeFi strategies, analyzing on-chain data, and optimizing yield — all without human intervention.
              </p>

              <div className="flex gap-4 pt-4">
                <button className="btn-neon">
                  <span className="flex items-center gap-2">
                    <Zap size={18} />
                    Trade Now
                  </span>
                </button>
                <button className="px-6 py-3 border-2 border-neon-magenta text-neon-magenta hover:bg-neon-magenta hover:bg-opacity-10 transition-all duration-300 rounded font-semibold uppercase text-sm tracking-wider">
                  View Tokenomics
                </button>
              </div>
            </div>

            {/* Right - AI Visualization */}
            <div className="relative h-96 md:h-full min-h-96">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663458867329/XhVZHWv67YSfAWuQCwZm7m/hero-ai-visualization-6QTMLeRthgaHktMsWvpFfi.webp"
                alt="Neural Network AI Visualization"
                className="w-full h-full object-cover rounded-lg pulse-glow scanlines"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-neon-cyan" size={32} />
        </div>
      </section>

      {/* System Status */}
      <section className="relative py-16 border-t border-b border-neon-cyan border-opacity-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Status Card 1 */}
            <div className="card-neon">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-neon-lime pulse-glow" />
                <span className="text-sm uppercase tracking-wider font-mono text-neon-lime">Online</span>
              </div>
              <div className="space-y-2 text-sm font-mono text-gray-400">
                <div>PROC · 98%</div>
                <div>MEM · 4.2 GB</div>
                <div>NET · ACTIVE</div>
              </div>
            </div>

            {/* Status Card 2 */}
            <div className="card-neon">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-neon-cyan pulse-glow" />
                <span className="text-sm uppercase tracking-wider font-mono text-neon-cyan">Neural Network</span>
              </div>
              <div className="space-y-2 text-sm font-mono text-gray-400">
                <div>98% ACTIVE</div>
                <div>NODES · 512</div>
                <div>SYNC · 100%</div>
              </div>
            </div>

            {/* Status Card 3 */}
            <div className="card-neon">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-neon-magenta pulse-glow" />
                <span className="text-sm uppercase tracking-wider font-mono text-neon-magenta">Base Network</span>
              </div>
              <div className="space-y-2 text-sm font-mono text-gray-400">
                <div>AI AGENT · LIVE</div>
                <div>DEFI · READY</div>
                <div>STATUS · OPERATIONAL</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Antonix */}
      <section id="about" className="relative py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="glow-cyan">Built for the</span>
              <br />
              <span className="text-neon-magenta">Next Generation</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card-neon">
              <div className="text-3xl font-bold text-neon-cyan mb-4">01</div>
              <h3 className="text-xl font-bold mb-3">Autonomous Intelligence</h3>
              <p className="text-gray-400">
                Antonix AI agent operates 24/7, executing DeFi strategies, analyzing on-chain data, and optimizing yield — all without human intervention.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card-neon">
              <div className="text-3xl font-bold text-neon-magenta mb-4">02</div>
              <h3 className="text-xl font-bold mb-3">Fully Transparent</h3>
              <p className="text-gray-400">
                Contract will be renounced post-launch. LP will be locked. Zero hidden mechanics. Every transaction verifiable on Base blockchain.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card-neon">
              <div className="text-3xl font-bold text-neon-lime mb-4">03</div>
              <h3 className="text-xl font-bold mb-3">Community First</h3>
              <p className="text-gray-400">
                0% buy/sell tax. Fair launch. No VC allocations. Built by the community, for the community — on the fastest growing L2, Base.
              </p>
            </div>
          </div>

          {/* Features List */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-neon-cyan font-bold">◎</span>
              <span>CONTRACT RENOUNCED</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-neon-cyan font-bold">◎</span>
              <span>LP LOCKED</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-neon-lime font-bold">✓</span>
              <span>0% TAX</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-neon-lime font-bold">✓</span>
              <span>FAIR LAUNCH</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-neon-lime font-bold">✓</span>
              <span>NO PRE-SALE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Tokenomics */}
      <section id="token" className="relative py-24 border-t border-neon-cyan border-opacity-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="glow-magenta">Transparent</span>
            <br />
            <span className="text-neon-cyan">Tokenomics</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Tokenomics Image */}
            <div className="h-96 rounded-lg overflow-hidden scanlines">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663458867329/XhVZHWv67YSfAWuQCwZm7m/tokenomics-background-bRrMgd8JuR64MGFhDaxJ7X.webp"
                alt="Tokenomics Distribution"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Tokenomics Details */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-neon-cyan border-opacity-30">
                  <span className="text-gray-400">Liquidity Pool</span>
                  <span className="text-neon-cyan font-bold text-2xl">40%</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-neon-cyan border-opacity-30">
                  <span className="text-gray-400">Marketing</span>
                  <span className="text-neon-magenta font-bold text-2xl">20%</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-neon-cyan border-opacity-30">
                  <span className="text-gray-400">Team · Vested</span>
                  <span className="text-neon-lime font-bold text-2xl">15%</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-neon-cyan border-opacity-30">
                  <span className="text-gray-400">Development</span>
                  <span className="text-neon-cyan font-bold text-2xl">15%</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-neon-cyan border-opacity-30">
                  <span className="text-gray-400">Community</span>
                  <span className="text-neon-magenta font-bold text-2xl">10%</span>
                </div>
              </div>

              <div className="card-neon mt-8">
                <div className="text-center">
                  <div className="text-5xl font-bold text-neon-cyan mb-2">1B</div>
                  <div className="text-gray-400">Total Supply</div>
                  <div className="text-2xl font-bold text-neon-lime mt-4">0%</div>
                  <div className="text-gray-400">Buy / Sell Tax</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contract Address */}
          <div className="mt-16 card-neon border-neon-magenta">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-sm uppercase tracking-wider text-neon-magenta font-mono mb-2">Contract Address</div>
                <div className="font-mono text-sm break-all">{CONTRACT_ADDRESS}</div>
              </div>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-4 py-2 border border-neon-magenta rounded hover:bg-neon-magenta hover:bg-opacity-10 transition-all duration-300 whitespace-nowrap"
              >
                <Copy size={18} />
                {copied ? "Copied!" : "Copy CA"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="relative py-24 border-t border-neon-cyan border-opacity-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-neon-lime">Building the</span>
            <br />
            <span className="glow-cyan">Roadmap</span>
          </h2>

          <div className="space-y-8 max-w-2xl mx-auto">
            {/* Phase 1 */}
            <div className="card-neon border-neon-lime">
              <div className="flex items-start gap-4">
                <div className="w-4 h-4 rounded-full bg-neon-lime mt-1 flex-shrink-0 pulse-glow" />
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-neon-lime font-mono mb-1">Live Now</div>
                  <h3 className="text-xl font-bold mb-2">Phase 1: Genesis</h3>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Website launch</li>
                    <li>• Community building</li>
                    <li>• Twitter / X active</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="card-neon border-neon-cyan">
              <div className="flex items-start gap-4">
                <div className="w-4 h-4 rounded-full bg-neon-cyan mt-1 flex-shrink-0 pulse-glow" />
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-neon-cyan font-mono mb-1">Live Now</div>
                  <h3 className="text-xl font-bold mb-2">Phase 2: Token Launch</h3>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• $ANTX deployed on Base ✓</li>
                    <li>• Virtual Protocol listing ✓</li>
                    <li>• Contract renounced ✓</li>
                    <li>• LP locked ✓</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Phase 3 */}
            <div className="card-neon border-neon-magenta opacity-75">
              <div className="flex items-start gap-4">
                <div className="w-4 h-4 rounded-full bg-neon-magenta mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-neon-magenta font-mono mb-1">Coming Soon</div>
                  <h3 className="text-xl font-bold mb-2">Phase 3: Growth</h3>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• CoinGecko listing</li>
                    <li>• CoinMarketCap listing</li>
                    <li>• 1,000+ holders</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Phase 4 */}
            <div className="card-neon border-gray-600 opacity-50">
              <div className="flex items-start gap-4">
                <div className="w-4 h-4 rounded-full bg-gray-600 mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-gray-500 font-mono mb-1">Planned</div>
                  <h3 className="text-xl font-bold mb-2">Phase 4: AI Agent v1</h3>
                  <ul className="text-sm text-gray-500 space-y-1">
                    <li>• Autonomous agent live</li>
                    <li>• DeFi trading signals</li>
                    <li>• X bot launch</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 border-t border-neon-cyan border-opacity-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            <span className="glow-cyan">$ANTX is Now Live</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Trade $ANTX on Virtual Protocol. Get your wallet ready and join the autonomous AI revolution.
          </p>
          <button className="btn-neon text-lg px-8 py-4">
            Buy $ANTX on Virtual Protocol
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-neon-cyan border-opacity-20 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-lg font-bold glow-cyan font-mono mb-4">◎ ANTONIX</div>
              <p className="text-sm text-gray-400">Autonomous AI Intelligence on Base</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-neon-cyan">Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Twitter / X</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Virtual Protocol</a></li>
                <li><a href="#" className="hover:text-neon-cyan transition-colors">Documentation</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-neon-magenta">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Base Network · 0% Tax · Fair Launch</li>
                <li>© 2025–2026 ANTONIX</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neon-cyan border-opacity-20 pt-8 text-center text-xs text-gray-500">
            <p>$ANTX is a community-driven utility token. This website does not constitute financial advice. Always conduct your own research (DYOR).</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
