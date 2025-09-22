// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract DRM {
    struct Asset {
        string name;
        string ipfsHash;
        address owner;
        bool isLicensed;
        address licensee;
    }

    mapping(uint256 => Asset) public assets;
    uint256 public assetCounter;

    event AssetRegistered(uint256 indexed assetId, string name, string ipfsHash, address owner);

    constructor() {}

    function registerAsset(string memory _name, string memory _ipfsHash) public {
        require(bytes(_name).length > 0, "Asset name is required");
        require(bytes(_ipfsHash).length > 0, "IPFS hash is required");

        assetCounter++;
        assets[assetCounter] = Asset(_name, _ipfsHash, msg.sender, false, address(0));

        emit AssetRegistered(assetCounter, _name, _ipfsHash, msg.sender);
    }

    function getAsset(uint256 _id) public view returns (
        string memory name,
        string memory ipfsHash,
        address owner,
        bool isLicensed,
        address licensee
    ) {
        Asset memory asset = assets[_id];
        return (asset.name, asset.ipfsHash, asset.owner, asset.isLicensed, asset.licensee);
    }

    function transferOwnership(uint256 _id, address _newOwner) public {
    require(msg.sender == assets[_id].owner, "Only owner can transfer");
    assets[_id].owner = _newOwner;

    // Reset license info if you want
    assets[_id].isLicensed = false;
    assets[_id].licensee = address(0);
}


    function issueLicense(uint256 _id, address _licensee) public {
        require(msg.sender == assets[_id].owner, "Only owner can license");
        require(!assets[_id].isLicensed, "Already licensed");

        assets[_id].isLicensed = true;
        assets[_id].licensee = _licensee;
    }
}
