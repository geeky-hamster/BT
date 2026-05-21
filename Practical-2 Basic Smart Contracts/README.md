# Practical No. 2 — Develop and Deploy Basic Smart Contracts Using Solidity

## Aim
To develop and deploy basic smart contracts on a private Ethereum network using Solidity, Remix IDE, Ganache, and MetaMask.

## Tools/Software Required
- **Ganache** — Local Ethereum blockchain
- **MetaMask** — Browser wallet
- **Remix IDE** — Web-based Solidity IDE
- **Web Browser** — Chrome/Brave

## Theory

### Solidity
Solidity is a high-level, object-oriented programming language used to write smart contracts on the Ethereum blockchain. It is statically typed, supports inheritance, libraries, and complex user-defined types.

### Smart Contracts
Smart contracts are self-executing programs stored on the blockchain that automatically run when predefined conditions are met. Key properties:
- **Immutable** — Once deployed, cannot be modified
- **Transparent** — Code is visible to all participants
- **Trustless** — No intermediary required
- **Secure** — Protected by blockchain cryptography

### Remix IDE
Remix IDE is a web-based integrated development environment for writing, compiling, testing, and deploying Solidity smart contracts. It provides:
- Code editor with syntax highlighting
- Solidity compiler with version selection
- Deploy and transaction interface
- Debugger and static analysis tools

### How Tools Work Together
```
Student (Browser)
    ↓
Remix IDE (Write & Compile Contract)
    ↓
MetaMask (Wallet & Permission)
    ↓
Ganache (Local Ethereum Network)
    ↓
Ethereum Blockchain (Private)
    ↓
Smart Contract Deployment
```

## Procedure/Steps

### Step 1: Setup Environment
1. Launch Ganache and click "Quickstart (Ethereum)"
2. Note the RPC URL: `HTTP://127.0.0.1:7545`
3. Open MetaMask and connect to the Ganache network (Chain ID: 1337)
4. Import a Ganache account using its private key

### Step 2: Write Smart Contract in Remix IDE
1. Open Remix IDE at https://remix.ethereum.org
2. In the File Explorer, create a new file named `Hello.sol`
3. Write the following Solidity code:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

contract HelloWorld {
    string public greet = "Hello World!";
}
```

### Step 3: Compile the Contract
1. Navigate to the "Solidity Compiler" tab (second icon)
2.	Select compiler version 0.8.33.
3.	Open Advanced Configurations and set:
    •	Language: Solidity
    •	EVM Version: Paris
4.	Click Compile HelloWorld.sol.
5. Verify no compilation errors appear
6. Check that the ABI and Bytecode are generated

### Step 4: Deploy the Contract
1. Go to "Deploy & Run Transactions" tab (third icon)
2. Set Environment to "Injected Provider — MetaMask"
3. Confirm the MetaMask connection when prompted
4. Verify Ganache network is selected in MetaMask
5. Select "Storage" from the contract dropdown
6. Click "Deploy"
7. Confirm the deployment transaction in MetaMask
8. Wait for the transaction to be confirmed

### Step 5: Interact with the Contract
1. In Remix, expand the deployed contract under "Deployed Contracts"
2. Test the `greet()` function:
   - Confirm the transaction in MetaMask
3. Observe the returned value 

### Step 6: Verify in Ganache
1. Switch to Ganache window
2. Check the "Transactions" tab — deployment and store transactions should appear
3. Check account balances — ETH should be deducted for gas fees

## Conclusion
This practical successfully demonstrated the development and deployment of a basic Solidity smart contract. The Hello contract was written in Remix IDE, compiled, deployed to a Ganache private network via MetaMask, and interacted with to greet and call "Hello". This confirms the complete workflow from contract creation to blockchain interaction.

## Viva Questions

### 1. What is Solidity?
Solidity is a high-level, object-oriented programming language designed for writing smart contracts on Ethereum and other EVM-compatible blockchains. It is statically typed and supports inheritance, libraries, and complex types.

### 2. What is a smart contract?
A smart contract is a self-executing program stored on the blockchain that automatically executes when predetermined conditions are met. It enables trustless agreements without intermediaries.

### 3. What is Remix IDE?
Remix IDE is a web-based development environment for Ethereum smart contracts. It provides tools for writing, compiling, testing, debugging, and deploying Solidity code directly from a browser.

### 4. What is contract deployment?
Contract deployment is the process of compiling Solidity code and submitting the resulting bytecode to the blockchain via a transaction. Once deployed, the contract gets a unique address and becomes permanently stored on the blockchain.

### 5. What is blockchain immutability?
Blockchain immutability means that once data (including smart contract code) is written to the blockchain, it cannot be altered or deleted. This ensures transparency and trust but requires careful testing before deployment.
