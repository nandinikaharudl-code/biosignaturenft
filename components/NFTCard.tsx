interface NFTCardProps {
  tokenId: number | string;
  imageUrl: string;
  traits: {
    personality: string;
    habits: string;
    preferences: string;
  };
  onEvolve?: (tokenId: number | string) => void;
  isEvolving?: boolean;
}

export default function NFTCard({ tokenId, imageUrl, traits, onEvolve, isEvolving }: NFTCardProps) {
  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-white/10 relative group hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_10px_30px_rgba(139,92,246,0.15)] flex flex-col h-full">
      <div className="aspect-square relative w-full border-b border-white/5 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={imageUrl} 
          alt={`BioSignature #${tokenId}`}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white font-mono text-xs px-3 py-1 rounded-full border border-white/10">
          #{tokenId.toString()}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col gap-4">
        <div className="space-y-2">
          <DetailRow label="Personality" value={traits.personality} />
          <DetailRow label="Habits" value={traits.habits} />
          <DetailRow label="Aesthetic" value={traits.preferences} />
        </div>

        {onEvolve && (
          <div className="mt-auto pt-4">
            <button
              onClick={() => onEvolve(tokenId)}
              disabled={isEvolving}
              className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed group-hover:border-purple-500/30"
            >
              {isEvolving ? "Evolving..." : "Evolve Identity"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="text-sm">
      <span className="text-gray-500 text-xs uppercase tracking-wider font-semibold block mb-0.5">{label}</span>
      <span className="text-gray-200 font-mono text-xs line-clamp-1">{value}</span>
    </div>
  );
}
