"use server";

import axios from "axios";

export const generateBioSigImage = async (prompt: string): Promise<string> => {
  if (!prompt) throw new Error("Prompt is required");
  
  const STABILITY_API_KEY = process.env.NEXT_STABILITY_API || "dummy_key";
  
  if (STABILITY_API_KEY === "dummy_key") {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="100%" height="100%" fill="#1a1a2e"/><circle cx="256" cy="256" r="150" fill="#8b5cf6" opacity="0.6"/><circle cx="256" cy="256" r="100" fill="#3b82f6" opacity="0.8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="24">BioSignature NFT</text></svg>`;
    const b64 = Buffer.from(svgStr).toString('base64');
    return `data:image/svg+xml;base64,${b64}`;
  }

  // Real implementation example for Stability AI (Text-to-Image)
  const engineId = "stable-diffusion-xl-1024-v1-0";
  const apiHost = "https://api.stability.ai";

  const response = await axios.post(
    `${apiHost}/v1/generation/${engineId}/text-to-image`,
    {
      text_prompts: [{ text: prompt }],
      cfg_scale: 7,
      height: 1024,
      width: 1024,
      samples: 1,
      steps: 30,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${STABILITY_API_KEY}`,
      },
    }
  );

  if (!response.data || !response.data.artifacts || response.data.artifacts.length === 0) {
    throw new Error("Failed to generate image.");
  }

  return `data:image/png;base64,${response.data.artifacts[0].base64}`;
};
