import dotenv from "dotenv";
import "@nomicfoundation/hardhat-toolbox";

dotenv.config();

/** @type import('hardhat/config').HardhatUserConfig */
export default {
  solidity: "0.8.28",

  networks: {
    baseSepolia: {
      url: process.env.BASE_SEPOLIA_RPC_URL,
      accounts: [process.env.PRIVATE_KEY],
    },
    celoAlfajores: {
      url: process.env.CELO_ALFAJORES_RPC_URL,
      accounts: [process.env.PRIVATE_KEY],
    },
  },
};
