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

    function registerVault(
        string calldata _cid,
        bytes calldata _encryptedKey,
        string calldata _label
    ) external onlyOwner notTriggered {
        require(bytes(_cid).length > 0, "CID cannot be empty");
        require(_encryptedKey.length > 0, "Encrypted key cannot be empty");
        require(bytes(_label).length > 0, "Label cannot be empty");

        vaults[vaultCount] = Vault({
            cid: _cid,
            encryptedKey: _encryptedKey,
            released: false,
            createdAt: block.timestamp,
            label: _label
        });

        emit VaultRegistered(vaultCount, _cid, _label);
        vaultCount++;
    }

    function addBeneficiary(address _wallet) external onlyOwner {
        require(_wallet != address(0), "Invalid address");
        require(_wallet != owner, "Owner cannot be a beneficiary");
        require(!isBeneficiary[_wallet], "Already a beneficiary");
        isBeneficiary[_wallet] = true;
        beneficiaryList.push(_wallet);
        emit BeneficiaryAdded(_wallet);
    }

    event BeneficiaryAdded(address indexed wallet);
    event BeneficiaryRemoved(address indexed wallet);

    function removeBeneficiary(address _wallet) external onlyOwner {
        require(isBeneficiary[_wallet], "Not a beneficiary");
        isBeneficiary[_wallet] = false;
        for (uint256 i = 0; i < beneficiaryList.length; i++) {
            if (beneficiaryList[i] == _wallet) {
                beneficiaryList[i] = beneficiaryList[beneficiaryList.length - 1];
                beneficiaryList.pop();
                break;
            }
        }
        emit BeneficiaryRemoved(_wallet);
    }

    function checkAndRelease(uint256 _vaultId) external {
        require(isExpired(), "Heartbeat interval has not expired yet");
        if (!triggered) {
            triggered = true;
            emit SwitchTriggered(block.timestamp, vaultCount);
        }
        Vault storage vault = vaults[_vaultId];
        require(!vault.released, "Vault already released");
        vault.released = true;
    }

    function getDecryptionKey(uint256 _vaultId)
        external view returns (bytes memory)
    {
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

    function getVaultInfo(uint256 _vaultId)
        external view returns (string memory cid, string memory label, bool released, uint256 createdAt)
    {
        Vault storage v = vaults[_vaultId];
        return (v.cid, v.label, v.released, v.createdAt);
    }

    function getBeneficiaries() external view returns (address[] memory) {
        return beneficiaryList;
    }

    function getStatus() external view returns (
        address _owner,
        uint256 _interval,
        uint256 _lastPing,
        uint256 _timeRemaining,
        bool _triggered,
        bool _expired,
        uint256 _vaultCount,
        bool _started
    ) {
        return (
            owner,
            interval,
            lastPing,
            this.timeRemaining(),
            triggered,
            isExpired(),
            vaultCount,
            started
        );
    }
}
