"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

export type TraitsConfig = {
  personality: string;
  habits: string;
  preferences: string;
};

interface TraitFormProps {
  onSubmit: (traits: TraitsConfig) => void;
  isLoading: boolean;
  buttonText?: string;
}

export default function TraitForm({ onSubmit, isLoading, buttonText = "Generate BioSig" }: TraitFormProps) {
  const [traits, setTraits] = useState<TraitsConfig>({
    personality: "",
    habits: "",
    preferences: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!traits.personality && !traits.habits && !traits.preferences) {
      alert("Please enter at least one trait to map your identity.");
      return;
    }
    onSubmit(traits);
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl flex flex-col gap-6">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Personality Traits</label>
          <input
            readOnly={isLoading}
            type="text"
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-sm"
            placeholder="e.g. Introverted, Analytical, Dreamer"
            value={traits.personality}
            onChange={(e) => setTraits({ ...traits, personality: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Key Habits</label>
          <input
            readOnly={isLoading}
            type="text"
            className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono text-sm"
            placeholder="e.g. Night owl, Avid reader, Runner"
            value={traits.habits}
            onChange={(e) => setTraits({ ...traits, habits: e.target.value })}
          />
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-300 mb-2">Aesthetic Preferences</label>
           <textarea
             readOnly={isLoading}
             rows={3}
             className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none font-mono text-sm"
             placeholder="e.g. Cyberpunk, Minimalist, Earthy tones..."
             value={traits.preferences}
             onChange={(e) => setTraits({ ...traits, preferences: e.target.value })}
           />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
        {isLoading ? "Processing..." : buttonText}
      </button>
    </form>
  );
}
