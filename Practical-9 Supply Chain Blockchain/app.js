let web3;
let contract;
let account;
const abi = [
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_id",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "_name",
        "type": "string"
      }
    ],
    "name": "createProduct",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_id",
        "type": "uint256"
      }
    ],
    "name": "deliverProduct",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_id",
        "type": "uint256"
      }
    ],
    "name": "getProduct",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      },
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      },
      {
        "internalType": "enum SupplyChain.State",
        "name": "",
        "type": "uint8"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "name": "products",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "id",
        "type": "uint256"
      },
      {
        "internalType": "string",
        "name": "name",
        "type": "string"
      },
      {
        "internalType": "address",
        "name": "manufacturer",
        "type": "address"
      },
      {
        "internalType": "enum SupplyChain.State",
        "name": "state",
        "type": "uint8"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_id",
        "type": "uint256"
      }
    ],
    "name": "shipProduct",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];
const address = "0x7b18B81504435d40097Fa4a777252cBc8449638B"; // Replace with your deployed contract address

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
