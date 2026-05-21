// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ConsensusSimulation {
    address[] public validators;
    mapping(address => bool) public hasVoted;
    mapping(address => bool) public voteChoice;
    uint public approveCount;
    uint public rejectCount;
    bool public consensusReached;

    constructor() {
        validators.push(0x8589070a85Af9ca171d85F8210103ea1b3Ff1820);
        validators.push(0xC502315EeaD844cc9e2E9897527607E3B2101e03);
    }

    function vote(bool approve) public {
        require(isValidator(msg.sender), "Not a validator");
        require(!hasVoted[msg.sender], "Already voted");
        hasVoted[msg.sender] = true;
        voteChoice[msg.sender] = approve;
        if (approve) {
            approveCount++;
        } else {
            rejectCount++;
        }
        checkConsensus();
    }

    function isValidator(address user) public view returns (bool) {
        for (uint i = 0; i < validators.length; i++) {
            if (validators[i] == user) {
                return true;
            }
        }
        return false;
    }

    function checkConsensus() internal {
        if (approveCount > validators.length / 2) {
            consensusReached = true;
        }
    }

    function getVote(address user) public view returns (string memory) {
        if (!hasVoted[user]) {
            return "Not Voted";
        }
        if (voteChoice[user]) {
            return "Approved";
        } else {
            return "Rejected";
        }
    }
}
