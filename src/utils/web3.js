import Web3 from "web3";
import DRM from "../contracts/DRM.json"; // Your contract ABI

const providerURL = "http://127.0.0.1:8545"; 

const account = "0x0F6b9B087F071e5E87BeB7C37E6de799648B4272"; //change using ganache provided value
const privateKey = "0x2a3a9f98f11927e66dd1489221aa7fb0795d308dcc7763e23897cb840db81658"; ////change using ganache provided value respective private key

const web3 = new Web3(new Web3.providers.HttpProvider(providerURL));

const contractAddress = "0xB2BeF9066D9a12e945460946fe365472b2857d71"; //after truffle provides contract address
const contract = new web3.eth.Contract(DRM.abi, contractAddress);

const sendSignedTransaction = async (method, ...args) => {
  const tx = contract.methods[method](...args);
  const gas = await tx.estimateGas({ from: account });
  const gasPrice = await web3.eth.getGasPrice();
  const data = tx.encodeABI();
  const nonce = await web3.eth.getTransactionCount(account);
  const chainId = await web3.eth.getChainId(); // ✅ THIS IS THE FIX

  const signedTx = await web3.eth.accounts.signTransaction(
    {
      to: contractAddress,
      data,
      gas,
      gasPrice,
      nonce,
      chainId,
    },
    privateKey
  );

  return web3.eth.sendSignedTransaction(signedTx.rawTransaction);
};

export { web3, contract, account, sendSignedTransaction };
