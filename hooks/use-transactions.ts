"use client"

import { useState, useEffect, useMemo } from 'react';
import { Transaction } from '@/components/transactions/columns';

export function useTransactions(data: Transaction[]) {
	const [typeFilter, setTypeFilter] = useState<string>('all');
	const [statusFilter, setStatusFilter] = useState<string>('all');
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		const timer = setTimeout(() => setIsLoading(false), 1000);
		return () => clearTimeout(timer);
	}, []);

	const filteredData = useMemo(() => {
		return data.filter((t) => {
			const matchesType = typeFilter === 'all' || t.type === typeFilter;
			const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
			return matchesType && matchesStatus;
		});
	}, [data, typeFilter, statusFilter]);

	const summary = useMemo(() => {
		const totalCredits = filteredData
			.filter((t) => t.type === 'credit')
			.reduce((sum, t) => sum + t.amount, 0);
		const totalDebits = filteredData
			.filter((t) => t.type === 'debit')
			.reduce((sum, t) => sum + t.amount, 0);
		return {
			totalCredits,
			totalDebits,
			netBalance: totalCredits - totalDebits,
		};
	}, [filteredData]);

	return {
		filteredData,
		summary,
		isLoading,
		typeFilter,
		setTypeFilter,
		statusFilter,
		setStatusFilter,
	};
}
