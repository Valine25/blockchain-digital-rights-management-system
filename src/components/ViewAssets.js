import React, { useEffect, useState } from "react";
import { contract } from "../utils/web3";
import "bootstrap/dist/css/bootstrap.min.css";

function ViewAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAssets = async () => {
    setLoading(true);
    setError("");

    try {
      const assetCount = await contract.methods.assetCounter().call();
      let assetList = [];

      for (let i = 1; i <= assetCount; i++) {
        const asset = await contract.methods.getAsset(i).call();
        assetList.push({
          id: i,
          name: asset[0],
          ipfsHash: asset[1],
          owner: asset[2],
          isLicensed: asset[3],
          licensee: asset[4],
        });
      }

      setAssets(assetList);
    } catch (err) {
      console.error("Error fetching assets:", err);
      setError("Failed to load assets. Please check your blockchain connection.");
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  return (
    <div className="container mt-5">
      <h2>Registered Digital Assets</h2>
      <button className="btn btn-secondary mb-3" onClick={fetchAssets} disabled={loading}>
        {loading ? "Refreshing..." : "Refresh List"}
      </button>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <p>Loading assets...</p>
      ) : assets.length === 0 ? (
        <p>No assets registered yet.</p>
      ) : (
        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>IPFS Hash</th>
              <th>Owner</th>
              <th>Licensed</th>
              <th>Licensee</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr key={asset.id}>
                <td>{asset.id}</td>
                <td>{asset.name}</td>
                <td>
                  <a
                    href={`https://ipfs.io/ipfs/${asset.ipfsHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={asset.ipfsHash}
                  >
                    {asset.ipfsHash.substring(0, 10)}...
                  </a>
                </td>
                <td>{asset.owner}</td>
                <td>{asset.isLicensed ? "Yes" : "No"}</td>
                <td>
                  {asset.licensee !== "0x0000000000000000000000000000000000000000"
                    ? asset.licensee
                    : "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewAssets;
