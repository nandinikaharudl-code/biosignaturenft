import Link from "next/link";
import { ArrowRight, BrainCircuit, Database, Sparkles, Fingerprint } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-8 relative z-10 w-full max-w-6xl mx-auto">
      
      {/* Hero Section */}
      <div className="text-center space-y-6 max-w-3xl mt-12 mb-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-purple-300 font-medium mb-4 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
          <Sparkles className="w-4 h-4" />
          <span>Powered by Nero Chain & Stability AI</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
          Encode Your <br />
          <span className="bg-clip-text text-transparent bg-linear-to-r from-blue-400 via-purple-500 to-fuchsia-500">
            Identity Matrix
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
          Transform your personality, habits, and aesthetics into a unique, on-chain BioSignature NFT. Dynamic, evolvable, and forever yours.
        </p>
        
        <div className="pt-8">
          <Link 
            href="/create" 
            className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            Create BioSig
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Pipeline Section */}
      <div className="w-full mt-16 pt-16 border-t border-white/5 pb-20">
        <h2 className="text-2xl font-semibold text-center mb-12 text-gray-300">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-linear-to-r from-transparent via-purple-500/50 to-transparent -translate-y-1/2 z-0"></div>

          <StepCard 
            icon={<Fingerprint className="w-6 h-6 text-blue-400" />}
            title="1. Map Traits"
            desc="Enter your unique personality, habits, and preferences."
          />
          <StepCard 
            icon={<BrainCircuit className="w-6 h-6 text-purple-400" />}
            title="2. AI Generation"
            desc="Stability AI translates your essence into a visual form."
          />
          <StepCard 
            icon={<Database className="w-6 h-6 text-fuchsia-400" />}
            title="3. IPFS Pinning"
            desc="Your identity is immutably stored via Pinata."
          />
          <StepCard 
            icon={<Fingerprint className="w-6 h-6 text-white" />}
            title="4. On-Chain"
            desc="Mint your soulbound-like BioSignature on Nero Chain."
          />
        </div>
      </div>

    </div>
  );
}

function StepCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center space-y-4 relative z-10 hover:-translate-y-2 transition-transform duration-300">
      <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 shadow-inner">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm text-gray-400 font-light">{desc}</p>
    </div>
  );
}
