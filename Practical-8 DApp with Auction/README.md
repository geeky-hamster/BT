# Practical No. 8 — Build a Basic DApp Integrated with a Smart Contract

## Aim
To build a Decentralized Application (DApp) that integrates a Solidity smart contract with a web-based frontend for a decentralized auction system.

## Tools/Software Required
- **Remix IDE** — Smart contract development and deployment
- **MetaMask** — Wallet and transaction signing
- **Web3.js** — JavaScript library for blockchain interaction
- **Sepolia Testnet**

## Theory

### DApp (Decentralized Application)
A DApp is an application that runs on a blockchain network rather than a centralized server. It consists of:
- **Frontend (UI):** Built using HTML, CSS, JavaScript
- **Smart Contract:** Backend logic written in Solidity
- **Blockchain Network:** Ethereum or test network for execution
- **Web3 Library:** JavaScript library to connect frontend with blockchain

### Web2 vs Web3
| Aspect | Web2 | Web3 |
|--------|------|------|
| Data Storage | Centralized servers | Decentralized blockchain |
| Ownership | Companies own data | Users own data |
| Backend | Server-side code | Smart contracts |
| Authentication | Email/Password | Crypto wallets |

### Auction Smart Contract
An auction contract manages:
- Bidding with ETH
- Tracking highest bidder
- Refunding outbid participants
- Ending auction and transferring funds to owner

### How Tools Work Together
```
User (Browser)
    ↓
HTML/CSS/JS (Frontend Interface)
    ↓
Web3.js (Blockchain Connection)
    ↓
MetaMask (Wallet & Signing)
    ↓
Auction Smart Contract (Blockchain)
    ↓
Transaction Execution
```

## Procedure/Steps

### Part 1: Smart Contract (Auction.sol)

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Auction {
    address public owner;
    uint public auctionEndTime;
    address public highestBidder;
    uint public highestBid;
    mapping(address => uint) public pendingReturns;
    bool public ended;

    constructor(uint _biddingTime) {
        owner = msg.sender;
        auctionEndTime = block.timestamp + _biddingTime;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner allowed");
        _;
    }

    modifier auctionActive() {
        require(block.timestamp < auctionEndTime, "Auction already ended");
        _;
    }

    modifier auctionEnded() {
        require(block.timestamp >= auctionEndTime, "Auction not yet ended");
        _;
    }

    function bid() public payable auctionActive {
        require(msg.value > highestBid, "There already is a higher bid");
        if (highestBid != 0) {
            pendingReturns[highestBidder] += highestBid;
        }
        highestBidder = msg.sender;
        highestBid = msg.value;
    }

    function withdraw() public {
        uint amount = pendingReturns[msg.sender];
        require(amount > 0, "No funds to withdraw");
        pendingReturns[msg.sender] = 0;
        payable(msg.sender).transfer(amount);
    }

    function endAuction() public onlyOwner auctionEnded {
        require(!ended, "Auction already ended");
        ended = true;
        payable(owner).transfer(highestBid);
    }

    function getTimeLeft() public view returns (uint) {
        if (block.timestamp >= auctionEndTime) {
            return 0;
        } else {
            return auctionEndTime - block.timestamp;
        }
    }
}
```

### Part 2: Deploy in Remix
1. Create `Auction.sol` in Remix IDE
2. Compile using Solidity Compiler tab (version 0.8.x)
3. Go to "Deploy & Run Transactions" tab
4. Environment: "Injected Provider — MetaMask" (Sepolia)
5. Enter bidding time in seconds (e.g., 300 for 5 minutes)
6. Click "Deploy" and confirm in MetaMask
7. **Copy the Contract Address and ABI**

### Part 3: Frontend Interface (index.html)

```html
<!DOCTYPE html>
<html>
<head>
    <title>Auction DApp</title>
</head>
<body>
    <h2>Decentralized Auction</h2>

    <h3>Place Bid</h3>
    <input type="number" id="bidAmount" placeholder="Enter Bid in Wei">
    <button onclick="placeBid()">Bid</button>

    <h3>Withdraw</h3>
    <button onclick="withdraw()">Withdraw Funds</button>

    <h3>Auction Info</h3>
    <button onclick="getInfo()">Get Info</button>
    <p id="output"></p>

    <button onclick="endAuction()">End Auction (Owner)</button>

    <script src="https://cdn.jsdelivr.net/npm/web3@1.8.2/dist/web3.min.js"></script>
    <script>
        let web3;
        let contract;
        let account;

        const abi = [ /* PASTE ABI HERE */ ];
        const address = "PASTE_CONTRACT_ADDRESS";

        window.onload = async () => {
            if (window.ethereum) {
                web3 = new Web3(window.ethereum);
                await window.ethereum.request({ method: 'eth_requestAccounts' });
                const accounts = await web3.eth.getAccounts();
                account = accounts[0];
                contract = new web3.eth.Contract(abi, address);
            }
        };

        async function placeBid() {
            const amount = document.getElementById("bidAmount").value;
            await contract.methods.bid().send({
                from: account,
                value: amount
            });
            alert("Bid Placed!");
        }

        async function withdraw() {
            await contract.methods.withdraw().send({ from: account });
            alert("Withdraw Successful!");
        }

        async function endAuction() {
            await contract.methods.endAuction().send({ from: account });
            alert("Auction Ended!");
        }

        async function getInfo() {
            const highestBid = await contract.methods.highestBid().call();
            const highestBidder = await contract.methods.highestBidder().call();
            const timeLeft = await contract.methods.getTimeLeft().call();
            document.getElementById("output").innerText =
                "Highest Bid: " + highestBid +
                "\nHighest Bidder: " + highestBidder +
                "\nTime Left: " + timeLeft + " seconds";
        }
    </script>
</body>
</html>
```

### Part 4: Testing the DApp
1. Deploy the contract on Sepolia testnet
2. Open the HTML file in a browser
3. **Connect the DApp to MetaMask** (click "Connect" / approve)
4. **Try Bidding:** Enter an amount in Wei and click Bid
5. **Get Info:** View highest bid, bidder, and time remaining
6. **Try Withdraw:** Withdraw if you were outbid
7. **End Auction:** Only the owner can end the auction after time expires

## Conclusion
Through this practical, we successfully built and integrated a DApp with a smart contract. We implemented a Solidity-based backend for auction logic and a frontend UI using HTML and JavaScript. By using Web3.js, we established a bridge between the browser and the blockchain, allowing real-time interaction such as placing bids and tracking the highest bidder.

## Viva Questions

### 1. What is a DApp?
A DApp (Decentralized Application) is an application that operates on a blockchain or peer-to-peer network rather than a single centralized server. Its backend logic is governed by smart contracts, ensuring transparency, security, and resistance to censorship.

### 2. What is the role of MetaMask?
MetaMask serves as a bridge (provider) that allows a browser to interact with the Ethereum blockchain. It provides identity management (account addresses) and transaction signing (approving transactions before sending to the network).

### 3. Difference between Web2 and Web3?
- **Web2:** Data is owned and managed by centralized companies on private servers.
- **Web3:** Data is stored on decentralized blockchains where users have full ownership and interact through trustless smart contracts.

### 4. What is gas in Ethereum?
Gas is a unit measuring the computational effort required to execute operations on Ethereum. Every transaction requires a fee paid in ETH to compensate validators for processing and securing the transaction.
