# Practical No. 4 — Interact with Deployed Smart Contract Using Web3.js/Ethers.js

## Aim
To interact with a deployed smart contract on the blockchain using Ethers.js/Web3.js from a frontend DApp.

## Tools/Software Required
- **MetaMask** — Browser wallet
- **Remix IDE** — Solidity development
- **Ethers.js** — JavaScript library for Ethereum interaction
- **Vite** — Frontend build tool
- **Node.js** — JavaScript runtime
- **Sepolia Test Network**

## Theory

### Web3.js
Web3.js is a JavaScript library used to interact with the Ethereum blockchain. It allows:
- Reading data from smart contracts
- Sending transactions
- Listening to blockchain events
- Managing wallet connections

### Ethers.js
Ethers.js is a lightweight, modular alternative to Web3.js. It provides:
- Simpler syntax and API
- Better modularity
- Efficient contract interaction
- Built-in wallet management

### ABI (Application Binary Interface)
ABI is a JSON file generated after compiling a smart contract. It defines:
- Function names and signatures
- Input and output parameters
- Event definitions
The ABI acts as a bridge between frontend applications and smart contracts.

### How Tools Work Together
```
Student (Browser)
    ↓
Remix IDE (Write, Compile & Deploy Smart Contract)
    ↓
MetaMask (Wallet & Transaction Signing)
    ↓
ChainList (Add Test Network to MetaMask)
    ↓
Ethereum Sepolia (Blockchain Test Network)
    ↓
Smart Contract Deployed on Blockchain
    ↓
JavaScript Interaction Layer (Ethers.js / Web3.js)
    ↓
MetaMask (Confirms Transactions)
    ↓
Blockchain Executes Transaction
    ↓
Result Returned to Remix Console / Browser
```

## Procedure/Steps

### Part 1: Installation and Configuration

#### 1.1 Install Node.js
1. Download Node.js LTS (v20 or above) from https://nodejs.org
2. During installation, ensure "Add to PATH" is selected
3. Verify installation:
   ```
   node -v
   npm -v
   ```

#### 1.2 Install MetaMask
1. Install MetaMask browser extension
2. Create a new wallet and store the seed phrase securely
3. Switch network to Sepolia (use ChainList)
4. Obtain free Sepolia ETH from a faucet

### Part 2: Smart Contract Development

#### 2.1 Write Contracts in Remix IDE

Create the following Solidity files:

**StoreNumber.sol** — Simple storage contract:
```solidity
// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.7;

contract StoreNumberTest {
    uint256 public number = 1;

    function updateNumber(uint256 _number) external {
        number = _number;
    }
}
```

**TestToken.sol** — Basic token contract:
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.7;

contract TestToken {
    string public name = "Test Token";
    string public symbol = "TTK";
    uint8 public decimals = 18;
    uint256 public totalSupply;
    mapping(address => uint256) public balanceOf;

    constructor(uint256 _initialSupply) {
        totalSupply = _initialSupply * 10 ** uint256(decimals);
        balanceOf[msg.sender] = totalSupply;
    }

    function transfer(address _to, uint256 _amount) public returns (bool) {
        require(balanceOf[msg.sender] >= _amount, "Insufficient balance");
        balanceOf[msg.sender] -= _amount;
        balanceOf[_to] += _amount;
        return true;
    }
}
```

**GoldPunk.sol** — NFT-style contract:
```solidity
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
```

**SlotMachine.sol** — Gambling game contract:
```solidity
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
```

**SlotMachineV2.sol** — With withdrawal pattern:
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.7;

contract SlotMachineV2 {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    receive() external payable {}

    function withdraw() public onlyOwner {
        payable(owner).transfer(address(this).balance);
    }
}
```

#### 2.2 Compile Contracts
1. Open Solidity Compiler tab in Remix
2. Select compiler version 0.8.7
3. Compile each Solidity file individually
4. Ensure no compilation errors

#### 2.3 Deploy StoreNumberTest Contract
1. Go to "Deploy & Run Transactions" tab
2. Environment: "Injected Provider — MetaMask"
3. Connect MetaMask when prompted
4. Ensure Sepolia network is selected in MetaMask
5. Select "StoreNumberTest" contract
6. Click "Deploy" and confirm in MetaMask
7. **Copy the deployed contract address**
8. **Copy the ABI from Compilation Details**

### Part 3: Frontend Project Setup

#### 3.1 Initialize Project
```bash
mkdir web3-practical
cd web3-practical
npm init -y
npm install ethers
npm install vite
```

#### 3.2 Configure package.json
Replace scripts section:
```json
"scripts": {
  "dev": "vite"
}
```

#### 3.3 Create index.html
```html
<!DOCTYPE html>
<html>
<head>
    <title>Web3 Practical</title>
</head>
<body>
    <h2>Store Number DApp</h2>
    <button onclick="connectWallet()">Connect Wallet</button>
    <button onclick="getNumber()">Get Number</button>
    <button onclick="setNumber()">Update Number</button>

    <script type="module" src="/index.js"></script>
</body>
</html>
```

#### 3.4 Create index.js
```javascript
import { ethers } from "ethers";

const contractAddress = "PASTE_YOUR_CONTRACT_ADDRESS";
const contractABI = [PASTE_FULL_ABI_FROM_REMIX];

let provider;
let signer;
let contract;

window.connectWallet = async function () {
    if (!window.ethereum) {
        alert("Install MetaMask");
        return;
    }
    await window.ethereum.request({ method: "eth_requestAccounts" });
    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    contract = new ethers.Contract(contractAddress, contractABI, signer);
    alert("Wallet Connected!");
};

window.getNumber = async function () {
    if (!contract) {
        alert("Connect wallet first");
        return;
    }
    const number = await contract.number();
    alert("Stored Number: " + number.toString());
};

window.setNumber = async function () {
    if (!contract) {
        alert("Connect wallet first");
        return;
    }
    const newNumber = prompt("Enter new number:");
    const tx = await contract.updateNumber(newNumber);
    await tx.wait();
    alert("Number Updated!");
};
```

### Part 4: Execution

1. In the project terminal, run:
   ```bash
   npm run dev
   ```
2. Open browser and navigate to `http://localhost:5173`
3. Click "Connect Wallet" and approve in MetaMask
4. Click "Get Number" to retrieve the stored value (initial: 1)
5. Click "Update Number", enter a new value, and confirm the transaction
6. Click "Get Number" again to verify the update

## Conclusion
This practical successfully demonstrated the deployment and interaction of a smart contract using Remix IDE and MetaMask. Integration with Ethers.js enabled read and write operations from a frontend application, confirming complete DApp interaction with the blockchain test network.

## Viva Questions

### 1. What is Web3.js?
Web3.js is a JavaScript library used to interact with the Ethereum blockchain. It enables developers to connect web applications to smart contracts and perform operations such as reading contract data, sending transactions, and listening to blockchain events.

### 2. What is Ethers.js?
Ethers.js is a lightweight JavaScript library for interacting with the Ethereum blockchain. It provides a simpler and modular approach compared to Web3.js for deploying contracts, calling functions, signing transactions, and interacting with wallets.

### 3. What is ABI?
ABI (Application Binary Interface) is a JSON file generated after compiling a smart contract. It defines how external applications interact with the contract, including function names, input/output parameters, and events. The ABI acts as a bridge between the smart contract and frontend applications.

### 4. What is a provider in Ethers.js?
In Ethers.js, a provider is an object that connects the application to the blockchain network for reading data. Examples include BrowserProvider (via MetaMask) and JsonRpcProvider (via an RPC URL).

### 5. Difference between read and write functions?
- **Read Functions (View/Pure):** Do not modify blockchain state, do not require gas fees, can be executed without sending a transaction.
- **Write Functions:** Modify blockchain data, require gas fees, require transaction confirmation through a wallet.

### 6. What is Injected Provider in Remix?
Injected Provider in Remix IDE connects Remix directly to a browser wallet like MetaMask. It allows Remix to use the wallet's selected network, access accounts, and sign/send real transactions.
