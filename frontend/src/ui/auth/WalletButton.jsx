import { Button } from '@/components/ui/button'
import { connectWallet } from '@/rtk/auth/walletThunk';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function WalletButton() {
    const dispatch = useDispatch();
    const { address, loading } = useSelector((state) => state.wallet);
    const handleConnectWallet = () => {
        dispatch(connectWallet());
        // console.log(address);
        // console.log("wallet connected");
    }
  return (
    <div>
      <Button onClick={handleConnectWallet}>
        {loading && !address
          ? 'Loading...'
          : address
          ? `${address?.slice(0, 7)}...${address?.slice(-5)}`
          : 'Connect Wallet'}
      </Button>
    </div>
  );
}
