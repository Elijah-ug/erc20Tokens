import React from 'react';
import { Transfer } from './Transfer';
import Balance from './Balance';

export default function Dashboard() {
  return (
    <div className='grid grid-cols-2 gap-10 p-15 w-full'>
      <Transfer />
      <Balance />
    </div>
  );
}
