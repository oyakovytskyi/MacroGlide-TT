'use client';

import { HeroUIProvider } from '@heroui/react';
import { ReduxProvider } from '@/store/provider';
import { useRouter } from 'next/navigation';
import { Toaster } from 'react-hot-toast';

export function Providers({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    return (
        <ReduxProvider>
            <HeroUIProvider navigate={router.push}>
                {children}
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: '#18181b',
                            color: '#fff',
                            border: '1px solid #27272a',
                        },
                    }}
                />
            </HeroUIProvider>
        </ReduxProvider>
    );
}
