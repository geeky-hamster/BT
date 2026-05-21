# Practical No. 5 — Perform Wallet Creation and Transaction on Testnets

## Aim
To create a cryptocurrency wallet, configure a test network, receive test tokens from a faucet, and perform a test transaction on the Ethereum testnet.

## Tools/Software Required
- **MetaMask** — Browser wallet
- **ChainList** — Network configuration
- **Ethereum Sepolia / Ephemery Testnet**
- **Testnet Faucet** — Sepolia Faucet / Ephemery Faucet
- **Web Browser** — Chrome/Brave

## Theory

### Cryptocurrency Wallet
A cryptocurrency wallet is a digital tool that allows users to store, send, and receive cryptocurrencies securely. Wallets do not physically store coins but store **private keys** that give access to blockchain assets. Key concepts:
- **Private Key:** A secret cryptographic code that gives full control over a wallet's funds. Used to sign transactions.
- **Public Address:** A unique alphanumeric identifier generated from the private key. Shared to receive cryptocurrency.

### Test Networks (Testnets)
Test networks simulate real blockchain environments but use free test tokens instead of real cryptocurrency. They are essential for:
- Development and testing without financial risk
- Learning blockchain concepts safely
- Testing smart contracts before mainnet deployment

### Transactions on Blockchain
Every transaction requires:
- **Sender address** — Who is sending
- **Receiver address** — Who is receiving
- **Amount** — Value to transfer
- **Gas fee** — Payment to validators for processing
- **Digital signature** — Cryptographically signed by sender's private key

### How Tools Work Together
```
Student (Browser)
    ↓
MetaMask (Wallet Creation & Signing)
    ↓
ChainList (Add Test Network)
    ↓
Ethereum Sepolia / Ethereum Ephemery
    ↓
Testnet Faucet (Receive Test Tokens)
    ↓
Send Transaction
    ↓
Blockchain Validates & Confirms
    ↓
Transaction Hash Generated
```

## Procedure/Steps

### Step 1: Install and Setup MetaMask
1. Install MetaMask browser extension from https://metamask.io
2. Click "Create a New Wallet"
3. Set a strong password
4. **CRITICAL:** Store the Secret Recovery Phrase in a secure location (offline)
5. Complete the onboarding

### Step 2: Connect to Sepolia Testnet via ChainList
1. Visit https://chainlist.org
2. Connect MetaMask when prompted
3. Search for "Sepolia" or "Hoodi"
4. Click "Add Chain" next to Ethereum Sepolia or Ethereum Hoodi
5. Approve the network switch in MetaMask
6. Verify MetaMask shows "Sepolia" or "Ethereum Hoodi" in the network dropdown

### Step 3: Obtain Test Tokens from Faucet
1. Visit a Sepolia faucet (e.g., https://sepolia-faucet.pk910.de (Sepolia) or https://hoodi-faucet.pk910.de (Ethereum Hoodi))
2. Connect your MetaMask wallet or paste your wallet address
3. Request test ETH (usually up to 0.5 ETH per request)
4. Wait for the transaction to be processed
5. Verify the balance in MetaMask

### Step 4: Send a Test Transaction
1. In MetaMask, ensure Sepolia network is selected
2. Click "Send"
3. Enter the recipient's wallet address (can use a second MetaMask account)
4. Enter the amount (e.g., 0.01 ETH)
5. Review the gas fee estimate
6. Click "Confirm"
7. Wait for the transaction to be mined (usually 15-30 seconds)

### Step 5: Verify the Transaction
1. In MetaMask, click "Activity" tab
2. The transaction should show as "Confirmed"
3. Click on the transaction to view details
4. Note the **Transaction Hash** (Tx Hash)
5. Copy the Tx Hash and search on https://sepolia.etherscan.io or https://eth-hoodi.blockscout.com/

### Step 6: Explore Transaction Details on Etherscan
1. Paste the Tx Hash on Sepolia Etherscan
2. View:
   - Transaction status (Success/Pending/Failed)
   - Block number and timestamp
   - From and To addresses
   - Amount transferred
   - Gas fee (Gas Used × Gas Price)
   - Transaction Hash

## Conclusion
In this experiment, we created a MetaMask wallet, connected to the Sepolia testnet using ChainList, received test tokens from a faucet, and successfully completed a test transaction. This process helped us understand wallet creation, network configuration, private key security, gas fees, and how blockchain validates and confirms transactions through a generated transaction hash.

## Viva Questions

### 1. What is a cryptocurrency wallet?
A cryptocurrency wallet is a digital tool that allows users to store, send, and receive cryptocurrencies. It does not store coins physically but securely stores private keys that provide access to blockchain assets.

### 2. What is a private key?
A private key is a secret cryptographic code that gives full control over a wallet's funds. It is used to sign transactions digitally and must be kept secure. If lost, the funds are unrecoverable.

### 3. What is a public address?
A public address is a unique alphanumeric identifier generated from the private key. It is shared with others to receive cryptocurrency, similar to a bank account number.

### 4. What is a test network?
A test network (testnet) is a blockchain environment used for development and testing. Networks like Ethereum Sepolia simulate real blockchain operations but use free test tokens instead of real money.

### 5. What is a faucet?
A faucet is a service that provides free test cryptocurrency tokens to users for testing transactions on a testnet. Faucets typically require a wallet address and may have daily limits.

### 6. What is a transaction hash?
A transaction hash (Tx Hash) is a unique identifier generated after a blockchain transaction is confirmed. It is used to track and verify the transaction on the blockchain explorer.
