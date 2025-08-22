import { createSlice } from "@reduxjs/toolkit";
import { getTokenName } from "./tokenThunk";

const initialState = {
    data: {},
    loading: false,
    error: null
}
const tokenSlice = createSlice({
    name: "token",
    initialState,
    extraReducers: (builder) => {
        builder
          .addCase(getTokenName.pending, state => {
            state.loading = true;
          })
          .addCase(getTokenName.fulfilled, (state, action) => {
              state.loading = false;
              state.data = action.payload;
          })
        .addCase(getTokenName.rejected, (state, action) => {
              state.loading = false;
              state.error = action.payload;
          });
    }
})
export default tokenSlice.reducer;
