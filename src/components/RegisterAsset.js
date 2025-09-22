import React, { useState } from "react";
import { contract, sendSignedTransaction } from "../utils/web3";
import UploadAsset from "./UploadAsset";

const RegisterAsset = () => {
  const [assetName, setAssetName] = useState("");
  const [ipfsHash, setIpfsHash] = useState("");
  const [loading, setLoading] = useState(false);

  const registerAsset = async () => {
    if (!assetName || !ipfsHash) {
      alert("Enter Asset Name and Upload a File!");
      return;
    }

    setLoading(true);
    try {
      console.log("Registering asset with name:", assetName);
      console.log("Registering asset with IPFS hash:", ipfsHash);

      await sendSignedTransaction("registerAsset", assetName, ipfsHash);
      alert("Asset Registered!");
      setAssetName("");
      setIpfsHash("");
    } catch (error) {
      console.error("Error registering asset:", error);
      alert("Transaction failed!");
    }
    setLoading(false);
  };

  return (
    <div className="container mt-3">
      <h2>Register Digital Asset</h2>
      <UploadAsset setIpfsHash={setIpfsHash} />
      <br />
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Asset Name"
        value={assetName}
        onChange={(e) => setAssetName(e.target.value)}
      />
      <button className="btn btn-primary" onClick={registerAsset} disabled={loading}>
        {loading ? "Registering..." : "Register Asset"}
      </button>
    </div>
  );
};

export default RegisterAsset;
