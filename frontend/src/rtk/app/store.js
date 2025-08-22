import { configureStore } from "@reduxjs/toolkit";
import walletSliceReducer from "../auth/walletSlice";
import tokenSliceReducer from "../features/token/tokenSlice";

export const store = configureStore({
    reducer: {
        "wallet": walletSliceReducer,
        "token": tokenSliceReducer
    }
})
