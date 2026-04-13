import { TraitsConfig } from "./TraitForm";

interface NFTPreviewProps {
  imageUrl: string;
  traits: TraitsConfig;
}

export default function NFTPreview({ imageUrl, traits }: NFTPreviewProps) {
  if (!imageUrl) return null;

  return (
    <div className="glass-card p-6 rounded-2xl flex flex-col gap-4 animate-in fade-in zoom-in duration-500 relative overflow-hidden group">
      {/* Decorative gradient behind image */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-500/10 to-purple-500/10 z-0"></div>
      
      <div className="relative z-10 w-full aspect-square rounded-xl overflow-hidden border border-white/10 shadow-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
           src={imageUrl} 
           alt="BioSignature Preview" 
           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        />
      </div>

      <div className="relative z-10 space-y-3 mt-4">
        <h3 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-white to-gray-400">
          Your Identity Matrix
        </h3>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          {traits.personality && (
            <span className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full">
              P: {traits.personality}
            </span>
          )}
          {traits.habits && (
            <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-full">
              H: {traits.habits}
            </span>
          )}
          {traits.preferences && (
            <span className="bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 px-3 py-1 rounded-full">
              A: {traits.preferences}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
