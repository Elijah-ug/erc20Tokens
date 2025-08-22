import { getTokenName } from '@/rtk/features/token/tokenThunk';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function TokenName() {
    const dispatch = useDispatch();
    const { data, loading, error } = useSelector((state) => state.token);
    console.log(data);
    useEffect(() => {
        dispatch(getTokenName());
    },[])
  return (
      <div>
          
    </div>
  )
}
