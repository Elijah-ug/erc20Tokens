import { createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { afroBlocksInstance } from '../contract/afroblocks';
import { formatEther } from 'ethers';

export const fetchAccountBalance = createAsyncThunk(
  'balance/fetchAccountBalance',
  async ({ address }, { rejectWithValue }) => {
    try {
      const contract = await afroBlocksInstance();
      const bal = await contract.balanceOf(address);
      const balance = formatEther(bal);
      return balance;
    } catch (error) {
      console.log(error.message);
      return rejectWithValue(error.message);
    }
  }
);
