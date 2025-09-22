import React, { useState } from "react";
import { account, sendSignedTransaction } from "../utils/web3";

function TransferOwnership() {
  const [assetId, setAssetId] = useState("");
  const [newOwner, setNewOwner] = useState("");
  const [loading, setLoading] = useState(false);

  const transferOwnership = async () => {
    if (!assetId || !newOwner) {
      alert("Enter Asset ID and New Owner Address!");
      return;
    }
    setLoading(true);
    try {
      await sendSignedTransaction("transferOwnership", assetId, newOwner);
      alert("Ownership Transferred Successfully!");
    } catch (error) {
      console.error("Error:", error);
      alert("Transaction failed!");
    }
    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <h2>Transfer Ownership</h2>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Asset ID"
        onChange={(e) => setAssetId(e.target.value)}
        disabled={loading}
      />
      <input
        type="text"
        className="form-control mb-2"
        placeholder="New Owner Address"
        onChange={(e) => setNewOwner(e.target.value)}
        disabled={loading}
      />
      <button
        className="btn btn-success"
        onClick={transferOwnership}
        disabled={loading}
      >
        {loading ? "Transferring..." : "Transfer Ownership"}
      </button>
    </div>
  );
}

export default TransferOwnership;
