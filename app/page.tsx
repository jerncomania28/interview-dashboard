
import { transactions, Transaction } from '@/components/transactions/columns';
import { DataTable } from '@/components/transactions/data-table';

import { DATA} from '@/lib/constants';

async function getData(): Promise<Transaction[]> {
  // Fetch data from your API here.
  return DATA;
}

export default async function DemoPage() {
  const data = await getData()

  return (
    <div className="w-full relative mx-auto py-10">
      <DataTable columns={transactions} data={data} />
    </div>
  )
}