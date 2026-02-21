"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface TransactionSummaryProps {
	totalCredits: number;
	totalDebits: number;
	netBalance: number;
}

function formatCurrency(amount: number) {
	return `₦${amount.toLocaleString()}`;
}

export function TransactionSummary({
	totalCredits,
	totalDebits,
	netBalance,
}: TransactionSummaryProps) {
	return (
		<div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-sm font-medium text-muted-foreground">
						Total Credits
					</CardTitle>
				</CardHeader>
				<CardContent>
					<p className="text-2xl font-bold text-green-600">
						{formatCurrency(totalCredits)}
					</p>
				</CardContent>
			</Card>

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-sm font-medium text-muted-foreground">
						Total Debits
					</CardTitle>
				</CardHeader>
				<CardContent>
					<p className="text-2xl font-bold text-red-600">
						{formatCurrency(totalDebits)}
					</p>
				</CardContent>
			</Card>

			<Card>
				<CardHeader className="pb-2">
					<CardTitle className="text-sm font-medium text-muted-foreground">
						Net Balance
					</CardTitle>
				</CardHeader>
				<CardContent>
					<p className="text-2xl font-bold">
						{formatCurrency(netBalance)}
					</p>
				</CardContent>
			</Card>
		</div>
	);
}
