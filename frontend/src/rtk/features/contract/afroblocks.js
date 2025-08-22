import {ethers} from "ethers"
import { afroBlocksAddress } from "../addresses/addresses";
import contractABI from "../../../instances/AfroBlocks.json"
const getProvider = () => {
    if (window.ethereum) {
        return new ethers.BrowserProvider(window.ethereum);
    } else {
        throw new Error("Metamask not installed");
    }
}

const getSigner = async () => {
    try {
        const provider = getProvider();
        await provider.send("eth_requestAccounts", []);
        return await provider.getSigner();
    } catch (error) {
        console.log("Logged in getSigner=> ", error.message);
        // throw new Error("An error ocurred");
    }
}

const afroBlocksInstance = async () => {
    try {
        const signer = await getSigner();
        const contractInstance = new ethers.Contract(afroBlocksAddress, contractABI.abi, signer);
        return contractInstance;
    } catch (error) {
        console.log(error.message);
    }
}
export {getProvider, getSigner, afroBlocksInstance}
