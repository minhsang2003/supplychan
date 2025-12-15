import abiCrowdSale from './abis/crowdSale.json';
import abiSupllyChain from './abis/supplyChain.json';
import abiAGTToken from './abis/agtToken.json';
import { ethers } from "ethers";

export const AGT_TOKEN_ADDRESS: string = '0x18F5294Fcc4D596B6db013808c1A65Ee2E1A0Df7';
export const CROWDSALE_ADDRESS: string = '0xD0413777181a589C294a9Bd68641f56e0Fc60270';
export const SUPPLYCHAIN_ADDRESS: string = '0x2BE6832EE92A175095975590A55D9b76efe875E1';
export const getAbiAGTToken = () => abiAGTToken;
export const getAbiCrowSale = () => abiCrowdSale;
export const getAbiSupplyChain = () => abiSupllyChain;
export const rpcProvider: ethers.providers.JsonRpcProvider = new ethers.providers.JsonRpcProvider(process.env.REACT_APP_NEXT_PUBLIC_RPC_TESTNET);

/* 
 "hoodi": {
    "AgriToken": "0x18F5294Fcc4D596B6db013808c1A65Ee2E1A0Df7",
    "Ico": "0xD0413777181a589C294a9Bd68641f56e0Fc60270",
    "SupplyChain": "0x2BE6832EE92A175095975590A55D9b76efe875E1"
  }

    "localhost": {
    "AgriToken": "0x18F5294Fcc4D596B6db013808c1A65Ee2E1A0Df7",
    "Ico": "0x2eBeC0A9509A88b88912542d6F700Fa10217b087",
    "SupplyChain": "0x6F2a768761Dbd079992538F775A8C3366d59F307"
  },
*/