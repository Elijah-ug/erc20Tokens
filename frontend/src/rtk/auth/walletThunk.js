import { createAsyncThunk } from "@reduxjs/toolkit";
export const connectWallet = createAsyncThunk(
    "wallet/connectWallet",
    async (_, { rejectWithValue }) => {
        try {
            if (!window.ethereum) console.log('Metamask not detected');
            const baseSepoliaChainId = '0x14a34';
            const fetchedChainId = await window.ethereum.request({method: "eth_chainId"})
            if (fetchedChainId !== baseSepoliaChainId) {
                await ethereum.window.request({
                  method: 'wallet_switchEthereumChain',
                  params: [{ chainId: baseSepoliaChainId }],
                });
                fetchedChainId = await window.ethereum.request({ method: 'eth_chainId' });
            }
            const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
            if (accounts.length === 0) {
                throw new Error("Base Sepolia nt found");
            }
            return {address: accounts[0]}
        } catch (error) {
            console.log(error);
            return rejectWithValue(error.message);
        }

    }
)
