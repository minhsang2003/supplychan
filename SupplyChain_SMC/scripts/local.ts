import { ethers, hardhatArguments } from 'hardhat';
import * as Config from './config';

async function main() {
    await Config.initConfig();
    const network = hardhatArguments.network ?? 'dev';
    const [deployer] = await ethers.getSigners();
    console.log('deploy from address: ', deployer.address);

    // const AgiToken = await ethers.getContractFactory("AgriToken");
    // const agriToken = await AgiToken.deploy();
    // console.log("AgriToken address: ", agriToken.address);
    // Config.setConfig(network + '.AgriToken', agriToken.address);

    const Ico = await ethers.getContractFactory("AGTCrowdSale");
    const ico = await Ico.deploy(10000, '0xCd1B2Bb089D6193e2E7DB1C19Bf31D49E0934eb3', "0x18F5294Fcc4D596B6db013808c1A65Ee2E1A0Df7")
    console.log("ICO address: ", ico.address);
    Config.setConfig(network + '.Ico', ico.address);
    console.log('Transfer token to ICO contract');
    // await agriToken.mint(ico.address, 100000);

    const SupplyChain = await ethers.getContractFactory("SupplyChain");
    const supplyChain = await SupplyChain.deploy('0xCd1B2Bb089D6193e2E7DB1C19Bf31D49E0934eb3', "0x18F5294Fcc4D596B6db013808c1A65Ee2E1A0Df7");
    console.log("Supplychain address: ", supplyChain.address);
    Config.setConfig(network + '.SupplyChain', supplyChain.address);

    await Config.updateConfig();
}

main()
    .then(() => process.exit(0))
    .catch(error => {
        console.log(error);
        process.exit(1)
    })