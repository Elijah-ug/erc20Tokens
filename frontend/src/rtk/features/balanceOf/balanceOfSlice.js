import { createSlice } from '@reduxjs/toolkit';
import { fetchAccountBalance } from './balanceOfThunk';

const initialState = {
  balance: '',
  loading: false,
  error: null,
};
const balanceOfSlice = createSlice({
  name: 'accBalance',
  initialState,
  extraReducers: builder => {
    builder
      .addCase(fetchAccountBalance.pending, state => {
        state.loading = true;
      })
      .addCase(fetchAccountBalance.fulfilled, (state, action) => {
        state.loading = false;
        state.balance = action.payload;
      })
      .addCase(fetchAccountBalance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export default balanceOfSlice.reducer;
