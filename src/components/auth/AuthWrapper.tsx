'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { checkAuth } from '@/store/features/authSlice';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
    const dispatch = useAppDispatch();
    const { isAuthenticated } = useAppSelector((state) => state.auth);
    const [isLogin, setIsLogin] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        dispatch(checkAuth());
        setMounted(true);
    }, [dispatch]);

    if (!mounted) return null;

    if (isAuthenticated) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-black p-4">
            {isLogin ? (
                <LoginForm onSwitch={() => setIsLogin(false)} />
            ) : (
                <RegisterForm onSwitch={() => setIsLogin(true)} />
            )}
        </div>
    );
}
