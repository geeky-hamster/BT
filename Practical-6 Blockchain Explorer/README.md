# Practical No. 6 — Study Block Data Using a Blockchain Explorer

## Aim
To study and analyze blockchain data including blocks, transactions, and wallet addresses using a blockchain explorer on a test network (Sepolia Etherscan).

## Tools/Software Required
- **Web Browser** — Chrome/Brave
- **Sepolia Etherscan** — https://sepolia.etherscan.io
- **Sepolia Testnet**

## Theory

### Blockchain Explorer
A blockchain explorer is a web-based tool that allows users to view and analyze blockchain data. It acts as a search engine for blockchain networks, providing transparency by allowing anyone to track:
- Block details (number, timestamp, size)
- Transaction history and status
- Wallet addresses and balances
- Smart contract interactions
- Gas fees and network statistics

### Testnet vs Mainnet Explorers
Testnet transactions can be viewed on specific explorers designed for that testnet (e.g., Sepolia Etherscan, Goerli Etherscan, Mumbai Polygonscan). These platforms act as public, real-time ledgers for test networks.

### Block Structure
Each block in a blockchain contains:
- **Block number** — Sequential identifier
- **Timestamp** — When the block was mined
- **Transactions** — List of included transactions
- **Miner/Validator** — Who created the block
- **Gas used** — Computational resources consumed
- **Gas limit** — Maximum gas allowed
- **Block hash** — Unique cryptographic identifier
- **Parent hash** — Hash of the previous block

## Procedure/Steps

### Step 1: Open Sepolia Blockchain Explorer
1. Open a web browser
2. Navigate to https://sepolia.etherscan.io
3. Observe the dashboard showing:
   - Latest blocks
   - Recent transactions
   - Network statistics

### Step 2: Search Using a Wallet Address
1. Copy a wallet address (from MetaMask or a previous transaction)
2. Paste it in the search bar at the top
3. Press Enter or click the search icon
4. Observe:
   - ETH balance
   - Token balances
   - Total number of transactions
   - Recent transaction history

### Step 3: View a Block
1. Click on a recent block number from the dashboard
2. Study the following block data:
   - **Block Height:** The block number
   - **Timestamp:** When the block was mined
   - **Transactions:** Number of transactions in this block
   - **Fee Recipient:** Validator who proposed the block
   - **Gas Used:** Actual gas consumed
   - **Gas Limit:** Maximum gas allowed
   - **Base Fee:** Minimum gas price
   - **Hash:** Unique block identifier
   - **Parent Hash:** Previous block's hash (showing the chain link)

### Step 4: View a Transaction
1. Click on any transaction hash
2. Study the transaction details:
   - **Transaction Hash:** Unique identifier
   - **Status:** Success / Pending / Failed
   - **Block:** Block number containing this transaction
   - **Timestamp:** When confirmed
   - **From:** Sender address
   - **To:** Recipient address (or contract address)
   - **Value:** Amount of ETH transferred
   - **Gas Limit:** Maximum gas allocated
   - **Gas Used:** Actual gas consumed
   - **Gas Price:** Price per unit of gas
   - **Transaction Fee:** Total fee (Gas Used × Gas Price)

### Step 5: Explore Additional Features
1. **Top Accounts:** View richest addresses on Sepolia
2. **Token Transfers:** Track ERC-20 token movements
3. **Contract Verification:** View verified smart contract source code
4. **Pending Transactions:** See mempool of unconfirmed transactions

## Conclusion
This practical helped in understanding blockchain data using Sepolia Etherscan on the Sepolia Testnet. It demonstrated how to view blocks, transactions, and wallet details, highlighting the transparency and structure of blockchain systems. Each block was shown to contain a timestamp, transaction list, validator details, and gas usage — with the parent hash linking blocks into an immutable chain.

## Viva Questions

### 1. What is a blockchain explorer?
A blockchain explorer is a web tool used to view transactions, blocks, and wallet details on a blockchain network. It provides transparency by allowing anyone to track activity on the network.

### 2. What is a block in blockchain?
A block is a container that stores a group of verified transactions. Each block is linked to the previous one using a cryptographic hash, forming a chain. It ensures data integrity and security.

### 3. What is a transaction hash?
A transaction hash (Tx Hash) is a unique identifier for every transaction on the blockchain. It is generated using cryptographic algorithms and helps users track and verify transaction details.

### 4. What information does a block contain?
A block contains transaction data, a timestamp, a nonce, the hash of the previous block, and its own unique hash. This structure ensures the chain remains secure and tamper-proof.

### 5. What is gas fee?
A gas fee is the cost required to perform a transaction or execute a smart contract on a blockchain. It is paid to network validators for processing work and is measured in gwei (1 ETH = 10^9 gwei).

### 6. Why are testnets used?
Testnets are separate blockchain networks used for testing without real money. Developers use them to test smart contracts and applications safely before deploying on the main network.
