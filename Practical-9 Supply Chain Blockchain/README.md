# Practical No. 9 — Design a Use-Case for Blockchain in Supply Chain

## Aim
To design and implement a blockchain-based supply chain tracking system using smart contracts and a frontend DApp to track products from manufacturing to delivery.

## Tools/Software Required
- **Remix IDE** — Smart contract development
- **MetaMask** — Wallet and transaction signing
- **Web3.js** — Blockchain interaction library
- **Hoodi Testnet / Sepolia Testnet**

## Theory

### Blockchain in Supply Chain
Blockchain enables critical features for supply chain management:
- **Transparency** — All stakeholders see the same data
- **Immutability** — Records cannot be tampered with
- **Decentralization** — No single point of control
- **Security** — Cryptographic protection of data

### Use Case: Product Tracking
In traditional supply chains, data is siloed in private databases, making it easy to forge records. Blockchain allows verification of a product's entire journey — from the manufacturer's address to the final delivery timestamp.

### Product Lifecycle States
1. **Created** — Manufacturer registers the product
2. **Shipped** — Distributor ships the product
3. **Delivered** — Retailer confirms delivery

### How Tools Work Together
```
Manufacturer (Creates Product)
    ↓
Distributor (Ships Product)
    ↓
Retailer (Confirms Delivery)
    ↓
Customer (Verifies Product History)
    ↓
Blockchain (Immutable Record)
```

## Procedure/Steps

### Step 1: Set Up the Smart Contract

Create a new file named `Supplychain.sol` in Remix IDE:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SupplyChain {
    enum State { Created, Shipped, Delivered }

    struct Product {
        uint id;
        string name;
        address manufacturer;
        State state;
    }

    mapping(uint => Product) public products;

    function createProduct(uint _id, string memory _name) public {
        products[_id] = Product(_id, _name, msg.sender, State.Created);
    }

    function shipProduct(uint _id) public {
        require(products[_id].state == State.Created, "Not in Created state");
        products[_id].state = State.Shipped;
    }

    function deliverProduct(uint _id) public {
        require(products[_id].state == State.Shipped, "Not in Shipped state");
        products[_id].state = State.Delivered;
    }

    function getProduct(uint _id) public view returns (uint, string memory, address, State) {
        Product memory p = products[_id];
        return (p.id, p.name, p.manufacturer, p.state);
    }
}
```

### Step 2: Compile and Deploy
1. Compile `Supplychain.sol` in Remix (version 0.8.x)
2. Deploy using Injected Provider (MetaMask on Hoodi/Sepolia testnet)
3. **Copy the Contract Address and ABI**

### Step 3: Create the Frontend

**File: index.html**
```html
<!DOCTYPE html>
<html>
<head>
    <title>Supply Chain DApp</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h2>Supply Chain DApp</h2>
    <div class="container">
        <h3>Create Product</h3>
        <input type="number" id="pid" placeholder="Product ID">
        <input type="text" id="pname" placeholder="Product Name">
        <button onclick="createProduct()">Create</button>

        <h3>Ship Product</h3>
        <input type="number" id="shipId" placeholder="Product ID">
        <button onclick="shipProduct()">Ship</button>

        <h3>Deliver Product</h3>
        <input type="number" id="deliverId" placeholder="Product ID">
        <button onclick="deliverProduct()">Deliver</button>

        <h3>Get Product Info</h3>
        <input type="number" id="getId" placeholder="Product ID">
        <button onclick="getProduct()">Get Info</button>
        <p id="output"></p>
    </div>
    <script src="https://cdn.jsdelivr.net/npm/web3@1.8.2/dist/web3.min.js"></script>
    <script src="app.js"></script>
</body>
</html>
```

**File: style.css**
```css
body {
    font-family: Arial;
    text-align: center;
    background: #f4f4f4;
}
.container {
    background: white;
    padding: 20px;
    margin: 50px auto;
    width: 400px;
    border-radius: 10px;
    box-shadow: 0px 0px 10px gray;
}
input {
    display: block;
    margin: 10px auto;
    padding: 8px;
    width: 80%;
}
button {
    padding: 10px;
    margin: 5px;
    cursor: pointer;
    background: #007bff;
    color: white;
    border: none;
}
```

**File: app.js**
```javascript
let web3;
let contract;
let account;
const abi = [ PASTE_ABI ];
const address = "PASTE_CONTRACT_ADDRESS";

window.onload = async () => {
    if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const accounts = await web3.eth.getAccounts();
        account = accounts[0];
        contract = new web3.eth.Contract(abi, address);
        console.log("Connected:", account);
    } else {
        alert("Install MetaMask!");
    }
};

async function createProduct() {
    const id = document.getElementById("pid").value;
    const name = document.getElementById("pname").value;
    await contract.methods.createProduct(id, name).send({ from: account });
    alert("Product Created!");
}

async function shipProduct() {
    const id = document.getElementById("shipId").value;
    await contract.methods.shipProduct(id).send({ from: account });
    alert("Product Shipped!");
}

async function deliverProduct() {
    const id = document.getElementById("deliverId").value;
    await contract.methods.deliverProduct(id).send({ from: account });
    alert("Product Delivered!");
}

async function getProduct() {
    const id = document.getElementById("getId").value;
    const product = await contract.methods.getProduct(id).call();
    const stateMap = ["Created", "Shipped", "Delivered"];
    document.getElementById("output").innerText =
        "ID: " + product[0] +
        "\nName: " + product[1] +
        "\nManufacturer: " + product[2] +
        "\nStatus: " + stateMap[product[3]];
}
```

### Step 4: Testing the Workflow
1. **Manufacturer:** Use "Create Product" to register a new item
2. **Distributor:** Use "Ship Product" to update shipment status
3. **Retailer:** Confirm delivery using "Deliver Product"
4. **Customer:** Use "Get Product Info" to verify the product's journey

## Conclusion
The design and implementation of this supply chain use-case successfully demonstrates how blockchain can decentralize a supply chain system. By using smart contracts, we automated status updates and ensured that product data is traceable and immutable. This confirms that DApps can provide a transparent framework for multiple stakeholders to interact securely without a central intermediary.

## Viva Questions

### 1. Why is blockchain useful in supply chain?
Blockchain provides end-to-end traceability. In traditional systems, data is siloed in private databases, making it easy to forge records. Blockchain allows verification of a product's entire journey from manufacturing to delivery, ensuring authenticity and reducing fraud.

### 2. What are smart contracts in finance?
Smart contracts are self-executing programs with agreement terms written directly into code. In finance, they automate processes like loan approvals, insurance payouts, and cross-border payments, eliminating manual invoicing and third-party escrow.

### 3. What is decentralization?
Decentralization refers to distributing authority and data across a peer-to-peer network. Every node in the blockchain network maintains a copy of the ledger, ensuring no single entity can change rules or shut down the system unilaterally.

### 4. What are limitations of blockchain?
- **Scalability:** Public blockchains can be slow and expensive for high transaction volumes
- **Complexity:** Integrating legacy systems requires specialized technical knowledge
- **Privacy:** Transaction details on public ledgers may be visible to all participants
