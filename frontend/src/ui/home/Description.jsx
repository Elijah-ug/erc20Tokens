import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function Description() {
  return (
    <Card className='w-full max-w-sm bg-gray-700 text-gray-300 border-none transition-transform duration-300 hover:scale-105 ease-in-out'>
      <CardHeader>
        <CardTitle>AfroBlocks Simple Description</CardTitle>
      </CardHeader>
      <CardContent>
        <div>AfroBlocks is an ERC20 token built on top of Base Sepolia</div>
      </CardContent>
    </Card>
  );
}
