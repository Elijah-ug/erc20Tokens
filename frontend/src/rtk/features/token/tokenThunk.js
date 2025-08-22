import { createAsyncThunk } from "@reduxjs/toolkit";
import { afroBlocksInstance } from "../contract/afroblocks";
import { formatEther, formatUnits, parseUnits } from "ethers";

export const getTokenName = createAsyncThunk(
  'token/getTokenName',
    async (_, { rejectWithValue }) => {
        const contract = await afroBlocksInstance();
         console.log('Data gotten ', contract.target);
        const name = await contract.name();
        const symbol = await contract.symbol();
        const decimals = await contract.decimals()
        const totalSupply = await contract.totalSupply();
        console.log("Data gotten")
        const data = { name, symbol, decimals: Number(decimals), totalSupply: formatEther(totalSupply),
        };

        console.log('symbol => ', data);
        return data;
    try {
    } catch (error) {
        console.log(error.message);
        return rejectWithValue(error.message);
    }
  }
);
