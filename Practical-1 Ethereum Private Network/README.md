# Practical No. 1 — Install and Configure Ethereum Private Network

## Aim
To install and configure a private Ethereum network using Ganache and MetaMask for local blockchain development and testing.

## Tools/Software Required
- **Ganache** — Local Ethereum blockchain (personal blockchain)
- **MetaMask** — Browser wallet extension
- **Web Browser** — Chrome/Brave/Firefox

## Theory

### Ethereum
Ethereum is a decentralized blockchain platform that allows developers to build and deploy smart contracts and decentralized applications (DApps). It uses Ether (ETH) as its native cryptocurrency and runs on a global network of computers (nodes).

### Private Ethereum Network
A private Ethereum network is a locally created blockchain used for learning, testing, and development purposes without using real Ether or connecting to the public Ethereum network. Benefits include:
- Fast testing with instant transactions
- No real money involved
- Full control over accounts and transactions
- No need for mining or consensus delays

### Ganache
Ganache is a personal Ethereum blockchain used to deploy contracts, develop applications, and run tests. It provides:
- Pre-funded accounts with 100 ETH each
- Instant transaction confirmation
- Visual blockchain explorer interface
- Configurable gas limits and block times

### MetaMask
MetaMask acts as a wallet and a bridge between the browser and the Ethereum network. It manages private keys, signs transactions, and connects DApps to the blockchain.

### How Tools Work Together
```
Student (Browser)
     ↓
MetaMask (Wallet & Permission)
     ↓
Ganache (Local Ethereum Network)
     ↓
Ethereum Blockchain
     ↓
Smart Contract / Transaction
```

## Procedure/Steps

### Step 1: Install Ganache
1. Visit https://archive.trufflesuite.com/ganache/
2. Download the installer for your operating system
3. Run the installer and follow the installation wizard
4. Launch Ganache after installation
5. Click "Quickstart (Ethereum)" to create a local blockchain
6. Note the RPC URL (default: `HTTP://127.0.0.1:7545`)
7. Observe the pre-funded accounts (10 accounts with 100 ETH each)

### Step 2: Install MetaMask
1. Visit https://metamask.io/download
2. Select your current browser from the options
3. Click "Add to Browser" and confirm the extension installation
4. Choose one of the following options:
   - **"Create a New Wallet"** — If you don't have an existing wallet
   - **"Import an Existing Wallet"** — If you have a seed phrase
5. Set a strong password for MetaMask
6. **CRITICAL:** Securely store the Secret Recovery Phrase (12/24 words)
7. Complete the onboarding process

### Step 3: Connect MetaMask to Ganache
1. In MetaMask, click the network dropdown at the top
2. Click "Add Network" → "Add a network manually"
3. Enter the following details:
   - **Network Name:** Ganache Local
   - **RPC URL:** http://127.0.0.1:7545
   - **Chain ID:** 1337
   - **Currency Symbol:** ETH
   - **Block Explorer URL:** (leave blank)
4. Click "Save"

### Step 4: Import Ganache Account into MetaMask
1. In Ganache, click the key icon next to any account to reveal its private key
2. Copy the private key
3. In MetaMask, click the account icon → "Add account or hardware wallet" → "Import account"
4. Paste the private key and click "Import"
5. The account should now show 100 ETH balance

### Step 5: Verify the Connection
1. In MetaMask, ensure "Ganache Local" network is selected
2. The account balance should display 100 ETH
3. In Ganache, you should see the connected account under "Accounts"
4. Send a small test transaction between accounts using MetaMask
5. Verify the transaction appears in Ganache's "Transactions" tab

## Conclusion
This practical demonstrated the installation and configuration of a private Ethereum network using Ganache and MetaMask. A local blockchain was created with pre-funded accounts, and MetaMask was successfully configured to interact with it. This setup provides a safe, free environment for developing and testing smart contracts and DApps without using real cryptocurrency.

## Viva Questions

### 1. What is Ethereum?
Ethereum is a decentralized, open-source blockchain platform that enables developers to build and deploy smart contracts and decentralized applications (DApps). It has its own native cryptocurrency called Ether (ETH).

### 2. What is a blockchain?
A blockchain is a distributed, decentralized digital ledger that records transactions across many computers. Each block contains a set of transactions and is linked to the previous block using cryptography, making it tamper-resistant.

### 3. What is a private Ethereum network?
A private Ethereum network is a local blockchain created for development and testing purposes. It does not connect to the public mainnet and uses test Ether instead of real cryptocurrency.

### 4. What is Ganache?
Ganache is a personal blockchain for Ethereum development. It provides pre-funded accounts, instant transaction confirmations, and a visual interface for testing smart contracts and DApps locally.

### 5. What is MetaMask?
MetaMask is a browser extension wallet that allows users to interact with the Ethereum blockchain. It manages private keys, signs transactions, and serves as a bridge between DApps and the blockchain.

### 6. What is Ether (ETH)?
Ether (ETH) is the native cryptocurrency of the Ethereum blockchain. It is used to pay for transaction fees (gas) and computational services on the network.

### 7. What is a smart contract?
A smart contract is a self-executing program stored on the blockchain that automatically runs when predefined conditions are met. It eliminates intermediaries and ensures transparent, trustless transactions.
