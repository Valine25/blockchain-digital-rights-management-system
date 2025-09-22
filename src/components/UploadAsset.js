import React, { useState } from "react";
import axios from "axios";

const UploadAsset = ({ setIpfsHash }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadedHash, setUploadedHash] = useState("");

  const uploadToIPFS = async () => {
    if (!file) {
      alert("Please select a file to upload!");
      return;
    }

    setLoading(true);
    setError("");
    setUploadedHash("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "pinata_api_key": "8b22a4cc90e2fbac9668",
          "pinata_secret_api_key": "fc038409515d3dc9353099cacdd98d778f7b32bf2ce938bc1c4ae1023818bd43",
        },
      });

      const hash = response.data.IpfsHash;
      setIpfsHash(hash);
      setUploadedHash(hash);
    } catch (error) {
      console.error("IPFS upload error:", error);
      setError("Upload failed. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="container mt-3">
      <h2>Upload File to IPFS</h2>
      <input
        type="file"
        className="form-control mb-2"
        onChange={(e) => setFile(e.target.files[0])}
        disabled={loading}
      />
      <button className="btn btn-secondary" onClick={uploadToIPFS} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>

      {uploadedHash && (
        <p className="mt-2">
          Uploaded! IPFS Hash:{" "}
          <a
            href={`https://ipfs.io/ipfs/${uploadedHash}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {uploadedHash}
          </a>
        </p>
      )}

      {error && <p className="text-danger mt-2">{error}</p>}
    </div>
  );
};

export default UploadAsset;
