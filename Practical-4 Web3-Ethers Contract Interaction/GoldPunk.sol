// SPDX-License-Identifier: MIT
pragma solidity ^0.8.7;

contract GoldPunk {
    string public name = "Gold Punk NFT";
    uint256 public totalNFTs;
    mapping(uint256 => address) public ownerOf;

    function mint() public {
        totalNFTs += 1;
        ownerOf[totalNFTs] = msg.sender;
    }

    function transferNFT(address _to, uint256 _tokenId) public {
        require(ownerOf[_tokenId] == msg.sender, "Not owner");
        ownerOf[_tokenId] = _to;
    }
}
