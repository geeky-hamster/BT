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
    "name": "shipProduct",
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
  }
];
const address = "0x9D7f74d0C41E726EC95884E0e97Fa6129e3b5E99"; // Replace with your deployed contract address

window.onload = async () => {
    if (window.ethereum) {
        try {
            web3 = new Web3(window.ethereum);
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            const accounts = await web3.eth.getAccounts();
            account = accounts[0];
            contract = new web3.eth.Contract(abi, address);
            console.log("Connected to account:", account);
        } catch (error) {
            console.error("User denied account access or error occurred:", error);
        }
    } else {
        alert("Please install MetaMask!");
    }
};

async function createProduct() {
    const id = document.getElementById("pid").value;
    const name = document.getElementById("pname").value;
    
    // Prevent empty string error
    if (!id || !name) return alert("Please enter both an ID and a Name.");

    try {
        await contract.methods.createProduct(id, name).send({ from: account });
        alert("Product Created!");
    } catch (error) {
        console.error("Error creating product:", error);
    }
}

async function shipProduct() {
    const id = document.getElementById("shipId").value;
    
    if (!id) return alert("Please enter an ID.");

    try {
        await contract.methods.shipProduct(id).send({ from: account });
        alert("Product Shipped!");
    } catch (error) {
        console.error("Error shipping product:", error);
    }
}

async function deliverProduct() {
    const id = document.getElementById("deliverId").value;
    
    if (!id) return alert("Please enter an ID.");

    try {
        await contract.methods.deliverProduct(id).send({ from: account });
        alert("Product Delivered!");
    } catch (error) {
        console.error("Error delivering product:", error);
    }
}

async function getProduct() {
    const id = document.getElementById("getId").value;
    
    if (!id) return alert("Please enter an ID to fetch.");

    try {
        const product = await contract.methods.getProduct(id).call();
        const stateMap = ["Created", "Shipped", "Delivered"];
        
        document.getElementById("output").innerText =
            "ID: " + product[0] +
            "\nName: " + product[1] +
            "\nManufacturer: " + product[2] +
            "\nStatus: " + stateMap[product[3]];
    } catch (error) {
        console.error("Error fetching product:", error);
        alert("Failed to get product. Check console. Are you on the right network?");
    }
}
