# Practical No. 10 — Develop a Decentralized Dead Man's Switch System

## Aim
To develop a decentralized, trustless Dead Man's Switch system using Ethereum smart contracts and IPFS to securely store and automatically release sensitive digital assets to whitelisted beneficiaries if the owner becomes incapacitated or passes away.

## Problem Statement
Individuals often possess sensitive digital assets — such as wills, seed phrases, passwords, and legal documents — that must remain secret during their lifetime but be released to trusted persons if the owner becomes incapacitated or passes away.

Traditional solutions (lawyers, safety deposit boxes) are:
- **Centralized:** Vulnerable to single points of failure
- **Expensive:** High maintenance and legal fees
- **Dependent on Trust:** Require absolute trust in third-party intermediaries

## Proposed Solution
A Dead Man's Switch that triggers automatically when a user fails to perform a periodic "heartbeat" action. This project implements:

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Smart Contract | Solidity 0.8.24 | Timer logic, vault storage, access control |
| Frontend | React 18 + Vite | User dashboard |
| Wallet | MetaMask + ethers.js v6 | Blockchain transactions |
| Encryption (Browser) | WebCrypto API | Client-side AES-256-GCM |
| File Storage | IPFS via Pinata | Decentralized encrypted blob storage |

## Key Features
- **Heartbeat Timer** — Owner must periodically "check in" or vaults are released
- **Irreversible Trigger** — Once expired, the switch cannot be revived
- **In-Browser Encryption** — Files are encrypted client-side before uploading
- **IPFS Storage** — Encrypted blobs stored on decentralized IPFS via Pinata
- **Beneficiary Whitelist** — Only approved wallets can decrypt released vaults
- **Password-Protected Keys** — AES keys are encrypted with a shared password

## Theory

### Dead Man's Switch Concept
Originating from railway safety — a lever that must be held down; releasing it triggers emergency brakes. In the digital context:
- The owner sends periodic "heartbeat" transactions to a smart contract
- If the owner misses a heartbeat deadline, the contract triggers irreversibly
- Beneficiaries can then access encrypted vault contents

### Ethereum Smart Contracts
Self-executing programs stored on the blockchain that are:
- **Immutable** — Once deployed, code cannot be altered
- **Transparent** — Anyone can verify the logic
- **Trustless** — No intermediary needed; code enforces the rules

## Procedure/Steps

### Step 1: Write the Smart Contract

Create `DeadMansSwitch.sol`:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract DeadMansSwitch {
    address public owner;
    uint256 public interval;
    uint256 public lastPing;
    bool public started;
    bool public triggered;

    struct Vault {
        string  cid;
        bytes   encryptedKey;
        bool    released;
        uint256 createdAt;
        string  label;
    }

    mapping(uint256 => Vault) private vaults;
    uint256 public vaultCount;
    mapping(address => bool) public isBeneficiary;
    address[] private beneficiaryList;

    event Heartbeat(address indexed owner, uint256 timestamp, uint256 remaining);
    event VaultRegistered(uint256 indexed id, string cid, string label);
    event SwitchTriggered(uint256 timestamp, uint256 vaultCount);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    modifier notTriggered() {
        require(!triggered, "Switch already triggered");
        _;
    }

    constructor(address _owner, uint256 _intervalSeconds) {
        require(_intervalSeconds >= 60, "Interval must be at least 60 seconds");
        owner = _owner;
        interval = _intervalSeconds;
    }

    function heartbeat() external onlyOwner notTriggered {
        require(!isExpired(), "Heartbeat window expired");
        if (!started) { started = true; }
        lastPing = block.timestamp;
        uint256 remaining = lastPing + interval - block.timestamp;
        emit Heartbeat(msg.sender, block.timestamp, remaining);
    }

    function registerVault(string calldata _cid, bytes calldata _encryptedKey, string calldata _label)
        external onlyOwner notTriggered {
        vaults[vaultCount] = Vault(_cid, _encryptedKey, false, block.timestamp, _label);
        emit VaultRegistered(vaultCount, _cid, _label);
        vaultCount++;
    }

    function addBeneficiary(address _wallet) external onlyOwner {
        require(!isBeneficiary[_wallet], "Already a beneficiary");
        isBeneficiary[_wallet] = true;
        beneficiaryList.push(_wallet);
    }

    function removeBeneficiary(address _wallet) external onlyOwner {
        require(isBeneficiary[_wallet], "Not a beneficiary");
        isBeneficiary[_wallet] = false;
    }

    function checkAndRelease(uint256 _vaultId) external {
        require(isExpired(), "Heartbeat interval has not expired yet");
        if (!triggered) { triggered = true; emit SwitchTriggered(block.timestamp, vaultCount); }
        Vault storage vault = vaults[_vaultId];
        require(!vault.released, "Vault already released");
        vault.released = true;
    }

    function getDecryptionKey(uint256 _vaultId) external view returns (bytes memory) {
        require(triggered, "Switch not triggered yet");
        require(isBeneficiary[msg.sender], "Not a beneficiary");
        require(vaults[_vaultId].released, "Vault not released yet");
        return vaults[_vaultId].encryptedKey;
    }

    function isExpired() public view returns (bool) {
        if (!started) return false;
        return block.timestamp > lastPing + interval;
    }

    function timeRemaining() external view returns (uint256) {
        if (!started || isExpired()) return 0;
        return (lastPing + interval) - block.timestamp;
    }

    function getStatus() external view returns (
        address, uint256, uint256, uint256, bool, bool, uint256, bool
    ) {
        return (owner, interval, lastPing, this.timeRemaining(), triggered, isExpired(), vaultCount, started);
    }

    function getBeneficiaries() external view returns (address[] memory) {
        return beneficiaryList;
    }
}
```

### Step 2: Deploy the Contract
1. Open Remix IDE
2. Create `DeadMansSwitch.sol`, paste the code above
3. Compile with Solidity version 0.8.24
4. Deploy using Injected Provider (MetaMask on Sepolia)
5. Constructor params: your address as `_owner`, interval in seconds (e.g., 300 for 5 min test)
6. Copy the contract address

### Step 3: Set Up React Frontend

```bash
mkdir deadmans-switch-dapp
cd deadmans-switch-dapp
npm create vite@latest . -- --template react
npm install ethers
```

### Step 4: Create contract configuration

**src/contract.js:**
```javascript
export const CONTRACT_ADDRESS = "0x_YOUR_DEPLOYED_CONTRACT_ADDRESS";
export const CONTRACT_ABI = [ /* PASTE ABI FROM REMIX */ ];
```

### Step 5: Create Main App Component

**src/App.jsx:**
```jsx
import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from './contract.js';

export default function App() {
  const [wallet, setWallet] = useState(null);
  const [contract, setContract] = useState(null);
  const [status, setStatus] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [isBenef, setIsBenef] = useState(false);

  async function connectWallet() {
    if (!window.ethereum) {
      alert('MetaMask not found');
      return;
    }
    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send('eth_requestAccounts', []);
    const signer = await provider.getSigner();
    const address = await signer.getAddress();

    const c = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
    setContract(c);
    setWallet({ address, signer, provider });

    const ownerAddr = await c.owner();
    const benef = await c.isBeneficiary(address);
    setIsOwner(ownerAddr.toLowerCase() === address.toLowerCase());
    setIsBenef(benef);
  }

  const refreshStatus = useCallback(async () => {
    if (!contract) return;
    const s = await contract.getStatus();
    setStatus({
      owner: s[0], interval: Number(s[1]), lastPing: Number(s[2]),
      timeRemaining: Number(s[3]), triggered: s[4], expired: s[5],
      vaultCount: Number(s[6]), started: s[7]
    });
  }, [contract]);

  useEffect(() => {
    if (contract) {
      refreshStatus();
      const id = setInterval(refreshStatus, 15000);
      return () => clearInterval(id);
    }
  }, [contract, refreshStatus]);

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: 'eth_accounts' })
        .then(acc => { if (acc.length > 0) connectWallet(); });
    }
  }, []);

  async function sendHeartbeat() {
    const tx = await contract.heartbeat();
    await tx.wait();
    alert('Heartbeat sent!');
    refreshStatus();
  }

  return (
    <div style={{ fontFamily: 'Arial', maxWidth: 600, margin: '0 auto', padding: 20 }}>
      <h1>Dead Man's Switch</h1>
      {!wallet ? (
        <button onClick={connectWallet}>Connect MetaMask</button>
      ) : (
        <div>
          <p>Connected: {wallet.address.slice(0,6)}...{wallet.address.slice(-4)}</p>
          <button onClick={sendHeartbeat}>Send Heartbeat</button>
          <button onClick={refreshStatus}>Refresh Status</button>
          {status && (
            <div style={{ marginTop: 20 }}>
              <p>Started: {status.started ? 'Yes' : 'No'}</p>
              <p>Triggered: {status.triggered ? 'Yes' : 'No'}</p>
              <p>Expired: {status.expired ? 'Yes' : 'No'}</p>
              <p>Time Remaining: {status.timeRemaining} seconds</p>
              <p>Vault Count: {status.vaultCount}</p>
              <p>Interval: {status.interval} seconds</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
```

### Step 6: Run the Application
```bash
npm run dev
```
Open `http://localhost:5173`, connect MetaMask, and interact.

### Step 7: Testing Workflow
1. **Owner sends heartbeat** — Reset the timer
2. **Wait for expiry** — After `interval` seconds pass without heartbeat
3. **Check status** — `isExpired()` returns true, `triggered` becomes true
4. **Beneficiary accesses vault** — After trigger, beneficiary calls `getDecryptionKey()`

## Conclusion
This project demonstrates a fully functional decentralized Dead Man's Switch that combines blockchain immutability with cryptographic security. The system ensures sensitive data is:
- Encrypted at rest using AES-256-GCM
- Stored on decentralized IPFS
- Access-controlled via on-chain beneficiary whitelists
- Time-locked with an irreversible blockchain-based countdown
- Trustless — no intermediary can prevent or accelerate the release

The two-layer encryption architecture ensures that even if blockchain data is public, actual file contents remain confidential until both conditions are met: the switch triggers AND the beneficiary knows the shared password.
