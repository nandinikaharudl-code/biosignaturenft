import { Contract } from "ethers";
import { bioSignatureNFTAbi } from "./abi";
import { getProvider, getSigner } from "./ethers";

const CONTRACT_ADDRESS = "0x5A14ba5223dB1bB368dB1d7851450A0098683e9a";

export const getContract = async (withSigner = false) => {
  if (withSigner) {
    const signer = await getSigner();
    return new Contract(CONTRACT_ADDRESS, bioSignatureNFTAbi, signer);
  }
  const provider = getProvider();
  return new Contract(CONTRACT_ADDRESS, bioSignatureNFTAbi, provider);
};

export const mintBioSig = async (tokenURI: string) => {
  const contract = await getContract(true);
  const tx = await contract.mintBioSig(tokenURI);
  return await tx.wait(); // Wait for confirmation
};

export const updateBioSig = async (tokenId: number | string, newURI: string) => {
  const contract = await getContract(true);
  const tx = await contract.updateBioSig(tokenId, newURI);
  return await tx.wait();
};

export const getUserNFTs = async (userAddress: string) => {
  const contract = await getContract(false);
  const tokenCounter = await contract.tokenCounter();
  
  const userNFTs = [];
  
  // Notice: Looping over tokenCounter is not highly efficient for large collections, 
  // but mandated by the contract limits if an enumeration mapping doesn't exist.
  // The contract is 1-indexed (tokenCounter starts at 0, increments then mints)
  const count = Number(tokenCounter);
  for (let i = 1; i <= count; i++) {
    try {
      const owner = await contract.ownerOf(i);
      if (owner.toLowerCase() === userAddress.toLowerCase()) {
        const uri = await contract.tokenURI(i);
        userNFTs.push({ tokenId: i, tokenURI: uri });
      }
    } catch (e) {
      // Burned or non-existent tokens might throw, we continue
      console.warn(`Could not fetch details for token ID ${i}`, e);
    }
  }
  
  return userNFTs;
};
