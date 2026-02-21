
import { ColumnDef } from '@tanstack/react-table';

export interface Transaction {
	id: number;
	amount: number;
	type: string;
	status: string;
	date: string;
}

 
export const transactions: ColumnDef<Transaction>[] = [
	{
		accessorKey: 'id',
		header: 'ID'
	},
	{
		accessorKey: 'amount',
		header: 'Amount'
	},
	{
		accessorKey: 'type',
		header: 'Type'
	},
	{
		accessorKey: 'date',
		header: 'Date'
	}
]