import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { afroBlocksInstance } from "../contract/afroblocks";

export const transferAfroBlocksTokens = createAsyncThunk(
    'tokens/transferAfroBlocksTokens',
    async ({ to, amount }) => {
        try {
            const contract = await afroBlocksInstance();
            const tx = await contract.transfer(to, amount);
            await tx.wait();
            toast.success("Transaction made successfully!");
            const txHash = tx.hash;
            return txHash;
        } catch (error) {
            console.log(error.message);
            toast.error("Transfer Failed!")
        }
    }
);
