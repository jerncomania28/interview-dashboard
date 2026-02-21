"use client"

import { transactions } from '@/components/transactions/columns';
import { DataTable } from '@/components/transactions/data-table';
import { TransactionFilters } from '@/components/transactions/transaction-filters';
import { TransactionSummary } from '@/components/transactions/transaction-summary';
import { useTransactions } from '@/hooks/use-transactions';
import { DATA } from '@/lib/constants';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
	const {
		filteredData,
		summary,
		isLoading,
		typeFilter,
		setTypeFilter,
		statusFilter,
		setStatusFilter,
	} = useTransactions(DATA);

	if (isLoading) {
		return (
			<div className="w-full max-w-5xl mx-auto py-10 space-y-6 px-4">
				<Skeleton className="h-8 w-64" />
				<div className="flex gap-4">
					<Skeleton className="h-10 w-37.5" />
					<Skeleton className="h-10 w-37.5" />
				</div>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
					<Skeleton className="h-24" />
					<Skeleton className="h-24" />
					<Skeleton className="h-24" />
				</div>
				<Skeleton className="h-64 w-full" />
			</div>
		);
	}

	return (
		<div className="w-full max-w-5xl mx-auto py-10 space-y-6 px-4">
			<h1 className="text-2xl font-bold">Transaction Dashboard</h1>

			<TransactionFilters
				typeFilter={typeFilter}
				onTypeChange={setTypeFilter}
				statusFilter={statusFilter}
				onStatusChange={setStatusFilter}
			/>

			<TransactionSummary
				totalCredits={summary.totalCredits}
				totalDebits={summary.totalDebits}
				netBalance={summary.netBalance}
			/>

			<DataTable columns={transactions} data={filteredData} />
		</div>
	);
}
