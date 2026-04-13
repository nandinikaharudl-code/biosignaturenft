// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.0/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.0/contracts/access/Ownable.sol";

contract BioSignatureNFT is ERC721URIStorage, Ownable {
    uint256 public tokenCounter;
    mapping(uint256 => address) public creators;

    constructor() ERC721("BioSignatureNFT", "BIOSIG") Ownable(msg.sender) {
        tokenCounter = 0;
    }

    function mintBioSig(string memory tokenURI) external returns (uint256) {
        tokenCounter++;
        uint256 tokenId = tokenCounter;

        _safeMint(msg.sender, tokenId);
        _setTokenURI(tokenId, tokenURI);
        creators[tokenId] = msg.sender;

        return tokenId;
    }

    function updateBioSig(uint256 tokenId, string memory newTokenURI) external {
        require(ownerOf(tokenId) == msg.sender, "Not token owner");
        _setTokenURI(tokenId, newTokenURI);
    }

    function getTokenURI(uint256 tokenId) external view returns (string memory) {
        require(ownerOf(tokenId) != address(0), "Token does not exist");
        return tokenURI(tokenId);
    }
}