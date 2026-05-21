# Practical No. 7 — Simulate a Blockchain Consensus Mechanism Using a Smart Contract

## Aim
To simulate a blockchain consensus mechanism using a Solidity smart contract where validators vote on transactions and consensus is achieved through majority approval.

## Tools/Software Required
- **Remix IDE** — Smart contract development
- **Web Browser** — Chrome/Brave
- **(Optional) MetaMask** — For testnet deployment
- **Sepolia Testnet** (optional)

## Theory

### Consensus Mechanism
A consensus mechanism is a process used in blockchain to achieve agreement among participants (validators) on a single data value or state of the ledger. It maintains trust without a central authority and ensures:
- All nodes agree on the same data
- Transactions are validated
- Fraud and double-spending are prevented
- Network security is maintained

### Types of Consensus
- **Proof of Work (PoW):** Validators solve complex mathematical problems (used by Bitcoin). High energy consumption.
- **Proof of Stake (PoS):** Validators are chosen based on their cryptocurrency stake (used by Ethereum). Energy-efficient.
- **Majority Voting:** Simple model where >50% agreement is required for consensus.

### Validators
Validators are participants who verify transactions and propose new blocks. They ensure only valid data is added to the ledger. In this practical, validators vote on whether to approve or reject a decision.

### How Tools Work Together
```
User (Browser)
    ↓
Remix IDE (Smart Contract Development)
    ↓
Solidity Code (Consensus Logic)
    ↓
Deployment (Remix VM / MetaMask)
    ↓
Validators (Accounts)
    ↓
Voting Process
    ↓
Consensus Result
```

## Procedure/Steps

### Step 1: Open Remix IDE
1. Go to https://remix.ethereum.org
2. Create a new file named `Consensus.sol`

### Step 2: Write the Solidity Smart Contract

```solidity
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
        validators.push(0x8589070a85Af9ca171d85F8210103ea1b3Ff1820); // Account 1
        validators.push(0xC502315EeaD844cc9e2E9897527607E3B2101e03); // Account 2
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
```

### Step 3: Compile the Contract
1. Go to "Solidity Compiler" tab
2. Select compiler version 0.8.x
3. Click "Compile Consensus.sol"
4. Verify no compilation errors

### Step 4: Deploy the Contract
**Option A: Remix VM (for testing)**
1. Go to "Deploy & Run Transactions" tab
2. Environment: "Remix VM"
3. Click "Deploy"

**Option B: Sepolia Testnet (for real simulation)**
1. Set Environment to "Injected Provider — MetaMask"
2. Ensure Sepolia network is selected in MetaMask
3. Click "Deploy" and confirm the transaction

### Step 5: Simulate Voting
1. In Remix, under "Deployed Contracts", expand ConsensusSimulation

**First Vote:**
1. Select Account 1
2. Enter `true` in the vote function
3. Click "transact"

**Second Vote:**
1. Change to Account 2
2. Enter `true` or `false`
3. Click "transact"

### Step 6: Observe Results
After voting, check these values:
- **approveCount:** Shows how many voted true
- **rejectCount:** Shows how many voted false
- **hasVoted(address):** Enter an address → returns true/false
- **getVote(address):** Returns "Approved", "Rejected", or "Not Voted"
- **consensusReached:** true if more than 50% approved

### Step 7: Understanding the Logic
- With 2 validators, consensus requires >1 approval (i.e., both must approve)
- If both vote true → consensusReached = true
- If one votes true and one false → consensusReached = false
- This demonstrates majority agreement in blockchain consensus

## Conclusion
In this practical, a blockchain consensus mechanism was successfully simulated using a Solidity smart contract. The voting-based approach demonstrated how validators participate in decision-making and how consensus is achieved when the majority approves. This experiment helped in understanding the importance of consensus in maintaining data integrity and trust in decentralized systems.

## Viva Questions

### 1. What is a consensus mechanism?
A consensus mechanism is a process used in blockchain to ensure all nodes agree on the same data or ledger state. It maintains trust without a central authority and helps validate transactions and prevent fraud.

### 2. What is the role of validators?
Validators are participants who verify transactions and vote or propose new blocks in the blockchain. They ensure that only valid data is added to the ledger. Their role is crucial for network security.

### 3. What is majority consensus?
Majority consensus means more than 50% of validators agree on a decision or block. Once the majority approves, the transaction is considered valid. It ensures fairness and prevents a single participant from controlling the system.

### 4. What happens if consensus is not reached?
If consensus is not reached, the block or transaction is rejected or not added to the blockchain. The network waits for agreement or retries the process. This prevents incorrect or malicious data from entering the system.

### 5. Difference between PoW and PoS?
- **Proof of Work (PoW):** Requires solving complex mathematical problems (used by Bitcoin). High energy consumption.
- **Proof of Stake (PoS):** Selects validators based on their cryptocurrency stake (used by Ethereum). More energy-efficient and faster.
