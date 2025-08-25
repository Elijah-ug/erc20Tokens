import { fetchAccountBalance } from '@/rtk/features/balanceOf/balanceOfThunk';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { balance } = useSelector(state => state.accBalance);
  const { address } = useSelector(state => state.wallet);
  useEffect(() => {
    dispatch(fetchAccountBalance({ address }));
  }, [address]);
  console.log(balance);
  return <div>Dashboard</div>;
}
