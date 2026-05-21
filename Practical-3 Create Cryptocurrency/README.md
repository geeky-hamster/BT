# Practical No. 3 — Create a Simple Cryptocurrency Using Blockchain Logic

## Aim
To create a custom ERC-20 cryptocurrency token on a test network using OpenZeppelin, Remix IDE, and MetaMask.

## Tools/Software Required
- **MetaMask** — Browser wallet
- **ChainList** — Test network configuration
- **OpenZeppelin Contracts** — Secure smart contract templates
- **Remix IDE** — Solidity development
- **Polygon Mumbai / Ethereum Sepolia Test Network**
- **Web Browser**

## Theory

### Cryptocurrency
A cryptocurrency is a digital asset that works on blockchain technology for secure and decentralized transactions. Cryptocurrencies are implemented using smart contracts that follow specific standards.

### ERC-20 Token Standard
ERC-20 is the most popular standard for fungible tokens on Ethereum. It defines a common set of rules including:
- `totalSupply()` — Total token supply
- `balanceOf(address)` — Token balance of an address
- `transfer(address, amount)` — Transfer tokens
- `approve(address, amount)` — Approve spending
- `transferFrom(from, to, amount)` — Transfer on behalf

### OpenZeppelin
OpenZeppelin provides pre-written, audited, and secure smart contract templates. Using OpenZeppelin reduces the risk of bugs and vulnerabilities in token contracts.

### Test Networks
Test networks (testnets) like Ethereum Sepolia simulate real blockchain environments using free test tokens. Developers can create and test cryptocurrencies without financial risk.

### How Tools Work Together
```
Student (Browser)
    ↓
MetaMask (Wallet)
    ↓
ChainList (Add Test Network)
    ↓
Remix IDE (Compile & Deploy Contract)
    ↓
OpenZeppelin (ERC20 Token Contract)
    ↓
Blockchain Test Network
    ↓
Custom Cryptocurrency Token
```

## Procedure/Steps

### Step 1: Add Sepolia Test Network to MetaMask
1. Visit https://chainlist.org
2. Search for "Sepolia"
3. Connect MetaMask when prompted
4. Click "Add Chain" for Ethereum Sepolia
5. Approve the network addition in MetaMask

### Step 2: Get Test ETH from Faucet
1. Search for "Sepolia Faucet" (e.g., https://sepoliafaucet.com)
2. Connect your MetaMask wallet
3. Request free test ETH
4. Verify the test ETH appears in your MetaMask balance

### Step 3: Write ERC-20 Token Contract in Remix IDE
1. Open Remix IDE at https://remix.ethereum.org
2. Create a new file named `MyToken.sol`
3. Import OpenZeppelin ERC20 contract {link : https://www.openzeppelin.com/solidity-contracts }(and customize it!!)and write the token:

```solidity
// SPDX-License-Identifier: MIT
// Compatible with OpenZeppelin Contracts ^5.6.0
pragma solidity ^0.8.27;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Permit} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

contract Lemon is ERC20, ERC20Permit {
    constructor(address recipient) ERC20("Lemon", "LMN") ERC20Permit("Lemon") {
        _mint(recipient, 10000 * 10 ** decimals());
    }
}
```

### Step 4: Compile the Contract
1. Go to Solidity Compiler tab
2. Select compiler version `0.8.7`
3. Click "Compile MyToken.sol"
4. Ensure the OpenZeppelin import resolves successfully

### Step 5: Deploy the Contract
1. Go to "Deploy & Run Transactions" tab
2. Set Environment to "Injected Provider — MetaMask"
3. Select network as Sepolia in MetaMask
4. Select "MyToken" from contract dropdown
5. Click "Deploy"
6. Confirm the deployment transaction in MetaMask

### Step 6: Interact with the Token
1. In Remix, under "Deployed Contracts", expand MyToken
2. Check `totalSupply()` — should show 1,000,000 MYC (with 18 decimals)
3. Check `balanceOf(owner)` — should show the total supply
4. Test `transfer()`:
   - Enter recipient address and amount
   - Click "transact" and confirm in MetaMask
5. Verify the recipient's balance using `balanceOf()`

### Step 7: View on Block Explorer
1. Copy the contract address from Remix
2. Go to https://sepolia.etherscan.io
3. Paste the contract address in the search bar
4. View the token details, transactions, and holders

## Conclusion
This practical successfully demonstrated the creation of a custom ERC-20 cryptocurrency token. Using OpenZeppelin's secure templates, a token named "MyCryptocurrency" (MYC) was deployed on the Sepolia test network with 1,000,000 initial supply. Token transfers were tested and verified on the blockchain explorer.

## Viva Questions

### 1. What is cryptocurrency?
Cryptocurrency is a digital or virtual currency that uses cryptography for security and operates on a decentralized blockchain network. It enables peer-to-peer transactions without intermediaries.

### 2. What is ERC-20 token?
ERC-20 is a technical standard for fungible tokens on the Ethereum blockchain. It defines a common interface including functions like `transfer()`, `balanceOf()`, and `approve()` that all token contracts must implement for interoperability.

### 3. What is MetaMask?
MetaMask is a browser extension cryptocurrency wallet that allows users to store Ether and tokens, interact with DApps, and manage blockchain identities. It acts as a bridge between browsers and the Ethereum network.

### 4. What is a test network?
A test network (testnet) is an alternative blockchain used exclusively for testing. It mimics the main network but uses free test tokens, allowing developers to experiment without financial risk.

### 5. What is Ethereum Sepolia?
Sepolia is a proof-of-stake test network for Ethereum, designed for developers to test their applications before deploying on the Ethereum mainnet. It uses free test ETH obtained from faucets.

### 6. What is OpenZeppelin?
OpenZeppelin is an open-source library of secure, audited smart contract templates for Ethereum. It provides standard implementations of ERC-20, ERC-721, and other common contract types.

### 7. What is a smart contract?
A smart contract is a self-executing program stored on the blockchain that automatically enforces the terms of an agreement when predetermined conditions are met.

### 8. What is ChainList?
ChainList is a website that provides a list of EVM-compatible blockchain networks. It allows users to add test networks and mainnets to MetaMask with a single click.

### 9. What is a faucet?
A faucet is a service that dispenses free test cryptocurrency tokens to developers for testing on testnets. It typically requires a wallet address and may have daily limits.
