'use client';

import { HeroUIProvider } from '@heroui/react';
import { ReduxProvider } from '@/store/provider';
import { useRouter } from 'next/navigation';

export function Providers({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    return (
        <ReduxProvider>
            <HeroUIProvider navigate={router.push}>
                {children}
            </HeroUIProvider>
        </ReduxProvider>
    );
}
