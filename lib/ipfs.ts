"use server";

import axios from "axios";

export interface BioSigMetadata {
  name: string;
  description: string;
  image: string;
  attributes: Array<{
    trait_type: string;
    value: string;
  }>;
}

export const uploadImage = async (base64Image: string): Promise<string> => {
  const PINATA_JWT = process.env.NEXT_PINATA_JWT || "dummy_jwt";
  
  if (PINATA_JWT === "dummy_jwt") {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return "QmDummyImageHash1234567890abcdef";
  }

  // Next.js Edge/Server compatible buffer parsing mapping standard Blob syntax to FormData
  const mimeString = base64Image.split(",")[0].split(":")[1].split(";")[0];
  const buffer = Buffer.from(base64Image.split(",")[1], 'base64');
  const blob = new Blob([buffer], { type: mimeString });
  const file = new File([blob], "biosig.png", { type: mimeString });

  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
    headers: {
      Authorization: `Bearer ${PINATA_JWT}`,
    },
  });

  return res.data.IpfsHash;
};

export const uploadMetadata = async (metadata: Record<string, unknown>): Promise<string> => {
  const PINATA_JWT = process.env.NEXT_PINATA_JWT || "dummy_jwt";
  
  if (PINATA_JWT === "dummy_jwt") {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return "ipfs://QmDummyMetadataHash1234567890abcdef";
  }

  const res = await axios.post("https://api.pinata.cloud/pinning/pinJSONToIPFS", metadata, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${PINATA_JWT}`,
    },
  });

  return `ipfs://${res.data.IpfsHash}`;
};

export const getMetadata = async (tokenURI: string): Promise<BioSigMetadata> => {
  const PINATA_JWT = process.env.NEXT_PINATA_JWT || "dummy_jwt";
  
  // 1. Immediately handle mock/dummy CIDs to prevent unnecessary external requests
  if (tokenURI.includes("QmDummyMetadataHash")) {
    return {
      name: "BioSignature",
      description: "A placeholder identity for development.",
      image: "https://placehold.co/400x400/0B0F19/FFF?text=BioSig+Mock",
      attributes: [
        { trait_type: "Personality", value: "Analytical" },
        { trait_type: "Habits", value: "Code-driven" },
        { trait_type: "Aesthetics", value: "Minimalist" },
      ]
    };
  }

  const gateways = [
    "https://gateway.pinata.cloud/ipfs/",
    "https://cloudflare-ipfs.com/ipfs/",
    "https://ipfs.io/ipfs/",
    "https://dweb.link/ipfs/"
  ];

  let cid = tokenURI;
  if (cid.startsWith("ipfs://")) {
    cid = cid.replace("ipfs://", "");
  } else if (cid.startsWith("https://")) {
    const parts = cid.split("/");
    cid = parts[parts.length - 1];
  }

  // 2. Iterate through gateways with headers to bypass simple bot protection
  for (const gateway of gateways) {
    try {
      const uri = `${gateway}${cid}`;
      const headers: Record<string, string> = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36"
      };
      
      // If using Pinata's gateway and we have a JWT, include it for potential prioritized access
      if (gateway.includes("pinata") && PINATA_JWT !== "dummy_jwt") {
        headers["Authorization"] = `Bearer ${PINATA_JWT}`;
      }

      const res = await axios.get(uri, { 
        timeout: 10000, 
        headers 
      });
      
      if (res.data) {
        return res.data;
      }
    } catch (err) {
      console.warn(`Gateway ${gateway} failed for CID ${cid}:`, (err as Error).message);
      continue;
    }
  }

  throw new Error(`Failed to fetch metadata for ${tokenURI} from all attempted gateways.`);
};
