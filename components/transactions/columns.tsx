"use client"

import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface Transaction {
	id: number;
	amount: number;
	type: string;
	status: string;
	date: string;
}

function formatCurrency(amount: number) {
	return `₦${amount.toLocaleString()}`;
}

export const transactions: ColumnDef<Transaction>[] = [
	{
		accessorKey: 'id',
		header: 'ID',
	},
	{
		accessorKey: 'amount',
		header: 'Amount',
		cell: ({ row }) => formatCurrency(row.getValue('amount')),
	},
	{
		accessorKey: 'type',
		header: 'Type',
		cell: ({ row }) => {
			const type = row.getValue('type') as string;
			return type.charAt(0).toUpperCase() + type.slice(1);
		},
	},
	{
		accessorKey: 'status',
		header: 'Status',
		cell: ({ row }) => {
			const status = row.getValue('status') as string;
			return status.charAt(0).toUpperCase() + status.slice(1);
		},
	},
	{
		accessorKey: 'date',
		header: ({ column }) => (
			<Button
				variant="ghost"
				onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
			>
				Date
				<ArrowUpDown className="ml-2 h-4 w-4" />
			</Button>
		),
	},
];
