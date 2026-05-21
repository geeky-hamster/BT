// SPDX-License-Identifier: MIT
pragma solidity ^0.8.7;

contract SlotMachine {
    uint256 public balance;
    event Played(address player, uint256 result);

    function deposit() public payable {
        balance += msg.value;
    }

    function play() public payable returns (uint256) {
        require(msg.value > 0, "Send ETH to play");
        uint256 random = uint256(
            keccak256(abi.encodePacked(block.timestamp, msg.sender))
        ) % 10;
        emit Played(msg.sender, random);
        if (random == 7) {
            payable(msg.sender).transfer(msg.value * 2);
        }
        return random;
    }
}
