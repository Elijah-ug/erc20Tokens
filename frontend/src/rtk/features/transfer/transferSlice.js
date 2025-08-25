import { createSlice } from '@reduxjs/toolkit';
import { transferAfroBlocksTokens } from './transferThunk';

const initialState = {
  txHash: "",
  loading: false,
  error: null,
};
const transferSlice = createSlice({
  name: 'tx',
  initialState,
  extraReducers: builder => {
    builder
      .addCase(transferAfroBlocksTokens.pending, state => {
        state.loading = true;
      })
      .addCase(transferAfroBlocksTokens.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(transferAfroBlocksTokens.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export default transferSlice.reducer;
