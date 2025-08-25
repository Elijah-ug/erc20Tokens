import { fetchAccountBalance } from '@/rtk/features/balanceOf/balanceOfThunk';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function Balance() {
  const dispatch = useDispatch();
  const { balance } = useSelector(state => state.accBalance);
  const { address } = useSelector(state => state.wallet);
  const { data, loading, error } = useSelector(state => state.token);
  useEffect(() => {
    dispatch(fetchAccountBalance({ address }));
  }, [address]);
  console.log(balance);
  return (
    <div className='bg-gray-700 grid p-3 rounded-lg'>
      <div className='grid grid-cols-2 gap-3 w-full '>
        <div className=''>
          <div className='flex flex-col gap-3'>
            <span>Your Balance: </span>
            <span>{balance + ' ' + data.symbol}</span>
          </div>
        </div>

        <div className='flex flex-col gap-3'>
          <h3 className='font-semibold'>Token Info</h3>
          <div className='flex items-center gap-3'>
            <span>Name: </span>
            <span>{data?.name}</span>
          </div>

          <div className='flex items-center gap-3'>
            <span>Symbol: </span>
            <span>{data?.symbol}</span>
          </div>

          <div className='flex items-center gap-3'>
            <span>Decimaps: </span>
            <span>{data.decimals}</span>
          </div>

          <div className='flex items-center gap-3'>
            <span>Tokens in circulation: </span>
            <span>{`${data.totalSupply} ${data.symbol}`}</span>
          </div>
        </div>
      </div>
      <div className='flex items-center gap-3'>
        <span>Token Address: </span>
        <span>{data.tokenAddress}</span>
      </div>
    </div>
  );
}
