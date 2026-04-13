"use client";

import { useState } from "react";
import TraitForm, { TraitsConfig } from "@/components/TraitForm";
import NFTPreview from "@/components/NFTPreview";
import Loader from "@/components/Loader";
import { generateBioSigImage } from "@/lib/ai";
import { uploadImage, uploadMetadata } from "@/lib/ipfs";
import { mintBioSig } from "@/lib/contract";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

type StatusStep = "idle" | "generating" | "pinning" | "minting" | "success" | "error";

export default function CreatePage() {
  const [status, setStatus] = useState<StatusStep>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [traits, setTraits] = useState<TraitsConfig | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  const handleGenerate = async (submittedTraits: TraitsConfig) => {
    try {
      setTraits(submittedTraits);
      setStatus("generating");
      setErrorMsg("");

      // 1. Conceptualize Prompt
      const basePrompt = `An abstract, surreal, highly detailed conceptual digital art piece representing a person with personality: ${submittedTraits.personality}, habits: ${submittedTraits.habits}, and aesthetic preferences: ${submittedTraits.preferences}. Volumetric lighting, 8k resolution, symbolic.`;
      
      const imageBase64 = await generateBioSigImage(basePrompt);
      setPreviewImage(imageBase64);

      setStatus("pinning");
      // 2. IPFS Upload Image
      const imageCID = await uploadImage(imageBase64);
      
      // 3. IPFS Upload Metadata
      const metadata = {
        name: "BioSignature",
        description: "An encoded identity mapped into digital art.",
        image: `ipfs://${imageCID}`,
        attributes: [
          { trait_type: "Personality", value: submittedTraits.personality },
          { trait_type: "Habits", value: submittedTraits.habits },
          { trait_type: "Aesthetics", value: submittedTraits.preferences },
        ]
      };
      
      const metadataURI = await uploadMetadata(metadata);

      setStatus("minting");
      // 4. Mint on-chain
      // This will pop up metamask.
      const receipt = await mintBioSig(metadataURI);
      
      setTxHash(receipt?.hash || "0xDummyHashConfirmed");
      setStatus("success");

    } catch (err: unknown) {
      console.error(err);
      setStatus("error");
      setErrorMsg((err as Error)?.message || "An unexpected error occurred during creation.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto w-full p-8 pt-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-400 to-purple-500 inline-block mb-2">
          Mint Your BioSignature
        </h1>
        <p className="text-gray-400">Map your psyche onto the Nero Chain.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Side: Form or Status */}
        <div className="w-full relative">
          {status === "idle" || status === "error" ? (
             <div className="animate-in fade-in slide-in-from-left-4 duration-500">
               {status === "error" && (
                 <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                   {errorMsg}
                 </div>
               )}
               <TraitForm 
                 onSubmit={handleGenerate} 
                 isLoading={false} 
               />
             </div>
          ) : status === "success" ? (
             <div className="glass-card p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-6 animate-in fade-in zoom-in duration-500 border-green-500/20">
               <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                 <CheckCircle2 className="w-10 h-10 text-green-400" />
               </div>
               <h2 className="text-2xl font-bold text-white">Identity Minted!</h2>
               <p className="text-gray-400 text-sm">
                 Your BioSignature is now perpetually recorded on-chain.
               </p>
               {txHash && (
                 <a 
                   href={`#`} 
                   target="_blank"
                   rel="noreferrer"
                   className="text-xs font-mono text-purple-400 hover:text-purple-300 underline underline-offset-4"
                 >
                   View Tx: {txHash.slice(0,10)}...{txHash.slice(-8)}
                 </a>
               )}
               <Link 
                 href="/dashboard"
                 className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors w-full justify-center mt-4"
               >
                 View in Dashboard
                 <ArrowRight className="w-4 h-4" />
               </Link>
             </div>
          ) : (
            <div className="h-full min-h-[400px] flex items-center justify-center">
               <Loader 
                 message={
                   status === "generating" ? "AI is conceptualizing your traits..." :
                   status === "pinning" ? "Securing assets to IPFS..." :
                   status === "minting" ? "Confirm transaction in your wallet..." :
                   "Processing..."
                 } 
               />
            </div>
          )}
        </div>

        {/* Right Side: Preview */}
        <div className="w-full lg:sticky lg:top-24">
           {previewImage && traits ? (
             <NFTPreview imageUrl={previewImage} traits={traits} />
           ) : (
             <div className="glass-card w-full aspect-square rounded-2xl border-dashed border-white/20 flex flex-col items-center justify-center text-gray-500 p-8 text-center animate-pulse">
                <Sparkles className="w-12 h-12 mb-4 opacity-50" />
                <p>Your generated identity will manifest here.</p>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
