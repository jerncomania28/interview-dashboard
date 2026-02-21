"use client"

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select';

interface TransactionFiltersProps {
	typeFilter: string;
	onTypeChange: (value: string) => void;
	statusFilter: string;
	onStatusChange: (value: string) => void;
}

export function TransactionFilters({
	typeFilter,
	onTypeChange,
	statusFilter,
	onStatusChange,
}: TransactionFiltersProps) {
	return (
		<div className="flex gap-4">
			<Select value={typeFilter} onValueChange={onTypeChange}>
				<SelectTrigger className="w-37.5">
					<SelectValue placeholder="Type" />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value="all">All Types</SelectItem>
					<SelectItem value="credit">Credit</SelectItem>
					<SelectItem value="debit">Debit</SelectItem>
				</SelectContent>
			</Select>

			<Select value={statusFilter} onValueChange={onStatusChange}>
				<SelectTrigger className="w-[150px]">
					<SelectValue placeholder="Status" />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value="all">All Statuses</SelectItem>
					<SelectItem value="success">Success</SelectItem>
					<SelectItem value="failed">Failed</SelectItem>
				</SelectContent>
			</Select>
		</div>
	);
}
