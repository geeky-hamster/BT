import { ethers } from "ethers";

const contractAddress = "0x6Be362573a57Db0F3d478d93bFa00e5294166527"; // Replace with your deployed contract address
//replace with your contract's ABI below
const contractABI = [
  {
    "inputs": [],
    "name": "number",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_number",
        "type": "uint256"
      }
    ],
    "name": "updateNumber",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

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
	const network = await provider.getNetwork();
	if (network.chainId !== 11155111n) {
		alert("Wrong network. Please switch MetaMask to Sepolia.");
		return;
	}
	const code = await provider.getCode(contractAddress);
	if (code === "0x") {
		alert("No contract found at this address on Sepolia. Check the address/ABI.");
		return;
	}
	signer = await provider.getSigner();
	contract = new ethers.Contract(contractAddress, contractABI, signer);
	alert("Wallet Connected!");
};

window.getNumber = async function () {
    if (!contract) {
        alert("Connect wallet first");
        return;
    }
	try {
		const number = await contract.number();
		alert("Stored Number: " + number.toString());
	} catch (err) {
		alert("Read failed: " + (err?.message || err));
	}
};

window.setNumber = async function () {
    if (!contract) {
        alert("Connect wallet first");
        return;
    }
	try {
		const newNumber = prompt("Enter new number:");
		const tx = await contract.updateNumber(newNumber);
		await tx.wait();
		alert("Number Updated!");
	} catch (err) {
		alert("Update failed: " + (err?.message || err));
	}
};
