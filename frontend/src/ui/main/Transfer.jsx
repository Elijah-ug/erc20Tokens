import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getTokenName } from '@/rtk/features/token/tokenThunk';
import { transferAfroBlocksTokens } from '@/rtk/features/transfer/transferThunk';
import { parseEther } from 'ethers';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export function Transfer() {
  const [takenValue, setTakenValue] = useState({ to: '', amount: '' });
  const dispatch = useDispatch();
  const { address } = useSelector(state => state.wallet);
  const { data, loading, error } = useSelector(state => state.token);
  useEffect(() => {
    dispatch(getTokenName());
  }, []);
  const handleTransferTokens = () => {
    console.log(typeof takenValue.amount);
    console.log(takenValue.to);
      if (!takenValue.to || !takenValue.amount) {
        console.log("Missing field(s)")
      }
      dispatch(
        transferAfroBlocksTokens({
          to: takenValue.to,
          amount: parseEther(takenValue.amount),
        })
      );
      setTakenValue({to: "", amount: ""})
  };
  return (
    <div className='px-10 py-10'>
      <Card className='w-full max-w-sm bg-gray-700 border-none text-gray-300 transition-transform duration-300 hover:scale-102 ease-in-out'>
        <CardHeader>
          <CardTitle>Send AfroBlocks Tokens</CardTitle>
        </CardHeader>
        <CardContent>
          <form>
            <div className='flex flex-col gap-6'>
              <div className='grid gap-2'>
                <Label htmlFor='address'>Address</Label>
                <Input
                  value={takenValue.to}
                  onChange={e => setTakenValue(prev => ({ ...prev, to: e.target.value }))}
                  id='address'
                  type='address'
                  placeholder='0x...'
                  required
                />
              </div>

              <div className='grid gap-2'>
                <Label htmlFor='amount'>Amount</Label>
                <Input
                  value={takenValue.amount}
                  onChange={e =>
                    setTakenValue(prev => ({ ...prev, amount: e.target.value }))
                  }
                  id='amount'
                  type='number'
                  required
                />
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className='flex-col gap-2'>
          <Button onClick={handleTransferTokens} type='button' className='w-full'>
            Send!
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
