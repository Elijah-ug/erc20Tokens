import { createSlice } from '@reduxjs/toolkit';
import { connectWallet } from './walletThunk';

const initialState = {
  loading: false,
  address: null,
  error: null,
};
const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  extraReducers: builder => {
      builder
          .addCase(connectWallet.pending, state => {
              state.loading = true;
          })
      .addCase(connectWallet.fulfilled, (state, action) => {
          state.address = action.payload.address;
        })
      .addCase(connectWallet.rejected,
        (state, action) => {
          state.address = action.payload.error || "Can't find address";
        })
  },
});
export default walletSlice.reducer;
