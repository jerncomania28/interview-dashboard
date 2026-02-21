"use client";

import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';

export default function Provider({ children }: {children: React.ReactNode}) {
	return (
		<SidebarProvider>
			<AppSidebar />
			<main className='w-full relative px-8'>
				<SidebarTrigger />
				{children}
			</main>
		</SidebarProvider>
	)
 }