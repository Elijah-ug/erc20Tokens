import React from 'react'
import Description from './Description'
import TokenName from './TokenName'
import { useSelector } from 'react-redux';

export default function Home() {
    const { data, loading, error } = useSelector(state => state.token);
    console.log(data)
  return (
      <div className="px-10 flex flex-col items-center py-5 gap-3" >
          <div className="text-2xl font-semibold text-amber-300">
              <h1>{ data&& (`${data.name} (${data.symbol})`)}</h1>
          </div>
          <div className="flex gap-14 mt-10">
              <Description />
              <TokenName/>
          </div>

    </div>
  )
}
