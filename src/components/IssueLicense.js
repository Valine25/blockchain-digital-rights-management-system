import React, { useState } from "react";
// import { sendSignedTransaction } from "../utils/web3";
import { sendSignedTransaction, account } from "../utils/web3";

function IssueLicense() {
  const [assetId, setAssetId] = useState("");
  const [loading, setLoading] = useState(false);

  const issueLicense = async () => {
    if (!assetId) {
      alert("Enter an Asset ID!");
      return;
    }
    setLoading(true);
    try {
      // Assuming the smart contract method is: issueLicense(uint256 assetId, address licensee)
      // We pass the licensee address as the same account in your setup
      await sendSignedTransaction("issueLicense", assetId, account);
      alert("License Issued Successfully!");
    } catch (error) {
      console.error("Error:", error);
      alert("Transaction failed!");
    }
    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <h2>Issue License</h2>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Asset ID"
        onChange={(e) => setAssetId(e.target.value)}
        disabled={loading}
      />
      <button className="btn btn-warning" onClick={issueLicense} disabled={loading}>
        {loading ? "Issuing License..." : "Issue License"}
      </button>
    </div>
  );
}

export default IssueLicense;
