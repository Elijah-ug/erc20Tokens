import dotenv from "dotenv";
dotenv.config();
import {buildModule} from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("AfroBlockModule", (m)=>{

    const owner_ = process.env.TREASURY_AND_OWNER;
    const treasury_ = process.env.TREASURY_AND_OWNER;

    const NAME = m.getParameter("_name", "AfroBlocks");
    const SYMBO = m.getParameter("_symbol", "AFB");
    const CAP = m.getParameter("cap", 21000000);
    const OWNER = m.getParameter("owner_", owner_);
    const TREASURY = m.getParameter("treasury_", treasury_);
    const INITIALMINT = m.getParameter('initialMint', 100000);


    const contract = m.contract("AfroBlocks", [NAME, SYMBO, CAP, OWNER, TREASURY, INITIALMINT]);

    return {contract}
})
// address==>0xd2d8eb06E3F91f0c15257762B29CBb101518fED0