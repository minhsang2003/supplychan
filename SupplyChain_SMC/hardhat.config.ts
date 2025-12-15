import "@nomicfoundation/hardhat-toolbox";
import dotenv from "dotenv";
dotenv.config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
   solidity: {
      version: "0.8.19",
      settings: {
         optimizer: {
            enabled: true,
            runs: 1,
         },
      }
   },
   networks: {
      bnb: {
         url: "https://bnb-testnet.g.alchemy.com/v2/8eZ8U-s9xu2rvsgD4sohO",
         accounts: [process.env.PRIVATE_KEY],
      },
      hoodi: {
         url: "https://eth-hoodi.g.alchemy.com/v2/8eZ8U-s9xu2rvsgD4sohO",
         accounts: [process.env.PRIVATE_KEY]
      },
      sepolia: {
         url: "https://eth-sepolia.g.alchemy.com/v2/8eZ8U-s9xu2rvsgD4sohO",
         accounts: [process.env.PRIVATE_KEY]
      },
      localhost: {
         url: "http://127.0.0.1:8545",
         accounts: [process.env.PRIVATE_KEY],
         chainId: 31337,
      }
   },
   etherscan: {
      apiKey: process.env.API_KEY
   }
};
