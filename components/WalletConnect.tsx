"use client";

import { useState, useEffect } from "react";
import { connectWallet } from "@/lib/ethers";
import { Wallet, LogOut } from "lucide-react";

export default function WalletConnect() {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    // Check if already connected on load
    const checkConnection = async () => {
      try {
        const isManuallyDisconnected = localStorage.getItem("wallet_disconnected") === "true";
        if (!isManuallyDisconnected && typeof window !== "undefined" && window.ethereum) {
          const accounts = await window.ethereum.request({ method: "eth_accounts" });
          if (accounts.length > 0) {
            setAddress(accounts[0]);
          }
        }
      } catch (err) {
        console.error("Failed to check wallet connection", err);
      }
    };
    checkConnection();
    
    // Setup listeners
    if (typeof window !== "undefined" && window.ethereum) {
      window.ethereum.on("accountsChanged", (accounts: string[]) => {
        const isManuallyDisconnected = localStorage.getItem("wallet_disconnected") === "true";
        if (accounts.length > 0 && !isManuallyDisconnected) {
          setAddress(accounts[0]);
        } else {
          setAddress(null);
        }
      });
    }
  }, []);

  const handleConnect = async () => {
    try {
      setIsConnecting(true);
      // Remove the disconnect flag if user explicitly clicks connect
      localStorage.removeItem("wallet_disconnected");
      const acc = await connectWallet();
      setAddress(acc);
    } catch (error: unknown) {
      console.error(error);
      const err = error as { message?: string, code?: number };
      let errMsg = err?.message || "Unknown error";
      // Handle the strict MetaMask pending request error visually
      if (err?.code === -32002) {
         errMsg = "Connection request already pending. Please open your MetaMask extension and approve.";
      }
      alert("Failed to connect wallet: " + errMsg);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setAddress(null);
    localStorage.setItem("wallet_disconnected", "true");
  };

  if (address) {
    return (
      <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10 shadow-[0_0_10px_rgba(255,255,255,0.05)]">
        <div className="flex items-center gap-2 pl-3 pr-2 py-1.5 focus:outline-none">
          <Wallet className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-medium font-mono text-white tracking-wide">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
        </div>
        <button 
          onClick={handleDisconnect}
          className="p-2 hover:bg-red-500/20 text-gray-400 hover:text-red-400 rounded-full transition-colors group"
          title="Disconnect Wallet"
        >
          <LogOut className="w-4 h-4 transition-transform group-hover:scale-110" />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isConnecting}
      className="flex items-center gap-2 bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 px-5 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105 shadow-[0_0_15px_rgba(59,130,246,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Wallet className="w-4 h-4" />
      {isConnecting ? "Connecting..." : "Connect Wallet"}
    </button>
  );
}
