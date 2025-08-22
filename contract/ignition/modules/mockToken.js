import dotenv from "dotenv";
dotenv.config();
import {buildModule} from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("MockTokenModule", (m)=>{


    const NAME = m.getParameter("_name", "MockToken");
    const SYMBOL = m.getParameter("_symbol", "MCT");
    const CAP = m.getParameter("cap", 21000000);
    const OWNER = m.getParameter("owner_", process.env.TREASURY_AND_OWNER);
    const TREASURY = m.getParameter("treasury_", process.env.TREASURY_AND_OWNER);
    const INITIALMINT = m.getParameter("initialMint", 100000);


    const contract = m.contract("MockToken", [NAME, SYMBOL, CAP, OWNER, TREASURY, INITIALMINT]);

    return {contract}
})
// address=>0x4640A3Dc9BCdD24096da65B6A3ab7adcB524AB81