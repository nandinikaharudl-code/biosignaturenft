"use client";

import { useState, useEffect } from "react";
import { getUserNFTs, updateBioSig } from "@/lib/contract";
import { getAddress } from "@/lib/ethers";
import { generateBioSigImage } from "@/lib/ai";
import { uploadImage, uploadMetadata, getMetadata, BioSigMetadata } from "@/lib/ipfs";
import NFTCard from "@/components/NFTCard";
import TraitForm, { TraitsConfig } from "@/components/TraitForm";
import Loader from "@/components/Loader";
import { Fingerprint, X } from "lucide-react";

interface ParsedNFT {
  tokenId: number | string;
  image: string;
  traits: TraitsConfig;
}

export default function DashboardPage() {
  const [nfts, setNfts] = useState<ParsedNFT[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [walletError, setWalletError] = useState("");
  
  // Evolution State
  const [evolvingTokenId, setEvolvingTokenId] = useState<number | string | null>(null);
  const [isEvolvingStatus, setIsEvolvingStatus] = useState<string>("");

  useEffect(() => {
    fetchMyNFTs();
  }, []);

  const fetchMyNFTs = async () => {
    try {
      setIsLoading(true);
      
      // Ensure we are on the correct network (Nero Testnet)
      const { switchNetwork } = await import("@/lib/ethers");
      await switchNetwork();
      
      const address = await getAddress();
      const rawNFTs = await getUserNFTs(address);
      
      const parsed: ParsedNFT[] = [];
      
      for (const nft of rawNFTs) {
        try {
          console.log(`Processing Token ID: ${nft.tokenId} with URI: ${nft.tokenURI}`);
          
          // Use Server Action to fetch metadata and avoid CORS/Failed to Fetch
          const data: BioSigMetadata = await getMetadata(nft.tokenURI);
          
          if (data) {
            console.log(`Metadata for #${nft.tokenId} fetched via server:`, data);

            let imgUrl = data.image || "";
            if (imgUrl.startsWith("ipfs://")) {
               imgUrl = imgUrl.replace("ipfs://", "https://gateway.pinata.cloud/ipfs/");
            }

            let personality = "", habits = "", preferences = "";
            (data.attributes || []).forEach((attr) => {
               if (attr.trait_type === "Personality") personality = attr.value;
               if (attr.trait_type === "Habits") habits = attr.value;
               if (attr.trait_type === "Aesthetics") preferences = attr.value;
            });

            parsed.push({
              tokenId: nft.tokenId,
              image: imgUrl || "https://placehold.co/400x400/0B0F19/FFF?text=BioSig",
              traits: { personality, habits, preferences }
            });
          }
        } catch (err) {
          console.error(`Error loading NFT #${nft.tokenId} via server-side action:`, err);
        }
      }
      setNfts(parsed);
      setWalletError("");
    } catch (err: unknown) {
      console.error(err);
      const e = err as Error;
      if (e.message.includes("provider not found") || e.message.includes("MetaMask")) {
        setWalletError("Wallet not connected. Please connect to view your BioSignatures.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const startEvolution = (tokenId: number | string) => {
    setEvolvingTokenId(tokenId);
  };

  const handleEvolveSubmit = async (newTraits: TraitsConfig) => {
    if (!evolvingTokenId) return;
    try {
      setIsEvolvingStatus("evolving");
      
      const basePrompt = `An evolved abstract, surreal, highly detailed conceptual digital art piece representing a person with personality: ${newTraits.personality}, habits: ${newTraits.habits}, and aesthetic preferences: ${newTraits.preferences}. Volumetric lighting, 8k resolution, symbolic.`;
      
      const imageBase64 = await generateBioSigImage(basePrompt);
      const imageCID = await uploadImage(imageBase64);
      
      const metadata = {
        name: "Evolved BioSignature",
        description: "An encoded identity mapped into digital art.",
        image: `ipfs://${imageCID}`,
        attributes: [
          { trait_type: "Personality", value: newTraits.personality },
          { trait_type: "Habits", value: newTraits.habits },
          { trait_type: "Aesthetics", value: newTraits.preferences },
        ]
      };
      
      const metadataURI = await uploadMetadata(metadata);
      
      // Update contract
      await updateBioSig(evolvingTokenId, metadataURI);
      
      // Refresh
      await fetchMyNFTs();
      setEvolvingTokenId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to evolve BioSig.");
    } finally {
      setIsEvolvingStatus("");
    }
  };

  if (isLoading) {
    return <div className="min-h-[80vh] flex items-center justify-center"><Loader message="Scanning blockchain..." /></div>;
  }

  if (walletError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Fingerprint className="w-16 h-16 text-gray-600 mb-4" />
        <p className="text-xl text-gray-300 font-medium">{walletError}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full p-8 pt-12 relative">
      <div className="mb-10">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-500 inline-block mb-2">
          Your Collection
        </h1>
        <p className="text-gray-400">Manage and evolve your on-chain identities.</p>
      </div>

      {nfts.length === 0 ? (
        <div className="glass-card p-12 rounded-2xl flex flex-col items-center text-center space-y-4">
           <Fingerprint className="w-12 h-12 text-gray-500 opacity-50" />
           <p className="text-gray-400 text-lg">No BioSignatures found for this address.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {nfts.map((nft) => (
            <NFTCard
              key={nft.tokenId}
              tokenId={nft.tokenId}
              imageUrl={nft.image}
              traits={nft.traits}
              onEvolve={startEvolution}
              isEvolving={isEvolvingStatus !== "" && evolvingTokenId === nft.tokenId}
            />
          ))}
        </div>
      )}

      {/* Evolution Modal Overlay */}
      {evolvingTokenId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="max-w-md w-full relative">
             <button 
               onClick={() => setEvolvingTokenId(null)}
               className="absolute -top-12 right-0 p-2 text-white/50 hover:text-white transition-colors"
               disabled={isEvolvingStatus !== ""}
             >
               <X className="w-6 h-6" />
             </button>
             {isEvolvingStatus ? (
               <div className="bg-[#0B0F19] border border-white/10 rounded-2xl p-8">
                 <Loader message="Synthesizing new identity..." />
               </div>
             ) : (
               <div className="animate-in zoom-in-95 duration-300">
                  <div className="bg-[#0B0F19] rounded-t-2xl px-8 pt-8 pb-4 border-t border-x border-white/10">
                    <h2 className="text-2xl font-bold text-white mb-2">Evolve #{evolvingTokenId.toString()}</h2>
                    <p className="text-sm text-gray-400">Shift your identity parameters.</p>
                  </div>
                  <div className="bg-transparent rounded-b-2xl">
                    <TraitForm 
                       onSubmit={handleEvolveSubmit} 
                       isLoading={false} 
                       buttonText="Confirm Evolution"
                    />
                  </div>
               </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
}
