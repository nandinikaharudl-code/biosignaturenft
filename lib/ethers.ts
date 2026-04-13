import { ethers } from "ethers";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ethereum?: any;
  }
}

// Nero Testnet configuration
const NERO_TESTNET_PARAMS = {
  chainId: "0x" + (689).toString(16),
  chainName: "Nero Testnet",
  nativeCurrency: {
    name: "NERO",
    symbol: "NERO",
    decimals: 18,
  },
  rpcUrls: ["https://rpc-testnet.nerochain.io"],
  blockExplorerUrls: ["https://testnet.neroscan.io"],
};

export const switchNetwork = async () => {
  if (typeof window === "undefined" || !window.ethereum) return;

  try {
    // Attempt to switch to Nero Testnet
    await window.ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: NERO_TESTNET_PARAMS.chainId }],
    });
  } catch (error: unknown) {
    const err = error as { code?: number; message?: string };
    // This error code indicates that the chain has not been added to MetaMask.
    if (err.code === 4902) {
      try {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [NERO_TESTNET_PARAMS],
        });
      } catch (addError) {
        console.error("Failed to add Nero Testnet", addError);
      }
    }
    console.error("Failed to switch to Nero Testnet", error);
  }
};

export const connectWallet = async () => {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("MetaMask (or a compatible Web3 wallet) is not installed.");
  }

  // Ensure user is on Nero Testnet
  await switchNetwork();

  // Request account access
  const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
  if (accounts.length === 0) {
    throw new Error("No accounts found. Please unlock your wallet.");
  }

  return accounts[0] as string;
};

export const getProvider = () => {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("Web3 provider not found");
  }
  return new ethers.BrowserProvider(window.ethereum);
};

export const getSigner = async () => {
  const provider = getProvider();
  return provider.getSigner();
};

export const getAddress = async () => {
  const signer = await getSigner();
  return signer.getAddress();
};
