import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getTokenName } from '@/rtk/features/token/tokenThunk';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function TokenName() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(state => state.token);
  // console.log(data);
  useEffect(() => {
    dispatch(getTokenName());
  }, []);
  return (
    <div>
      <Card className='w-full max-w-sm bg-gray-700 border-none text-gray-300 transition-transform duration-300 hover:scale-105 ease-in-out'>
        <CardHeader>
          <CardTitle>Use Cases</CardTitle>
        </CardHeader>
        <CardContent>
          <div className=''>
            <p>
              AfroBlocks token is used in various ways like staking, lending and yield
              farming
            </p>
            <p>
              AfroBlocks is also used as a utility token for the AfroBlocks Ecosystm which
              has RentalBlocks, UtilityBlocks and BodaBlocks projects
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
