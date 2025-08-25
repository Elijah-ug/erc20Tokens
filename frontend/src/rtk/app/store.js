import { configureStore } from "@reduxjs/toolkit";
import walletSliceReducer from "../auth/walletSlice";
import tokenSliceReducer from "../features/token/tokenSlice";
import transferSliceReducer from '../features/transfer/transferSlice';
import balanceOfSliceReducer from '../features/balanceOf/balanceOfSlice';

export const store = configureStore({
  reducer: {
    wallet: walletSliceReducer,
    token: tokenSliceReducer,
    tx: transferSliceReducer,
    accBalance: balanceOfSliceReducer,
  },
});
