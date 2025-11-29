'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input, Button } from '@heroui/react';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { loginUser } from '@/store/features/authSlice';
import { loginSchema, LoginFormData } from '@/lib/schemas/auth';

export default function LoginForm({ onSwitch }: { onSwitch: () => void }) {
    const dispatch = useAppDispatch();
    const { loading, error } = useAppSelector((state) => state.auth);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data: LoginFormData) => {
        dispatch(loginUser(data));
    };

    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg dark:bg-zinc-900">
            <h2 className="text-2xl font-bold text-center">Welcome Back</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                    {...register('displayName')}
                    label="Username"
                    placeholder="Enter your username"
                    isInvalid={!!errors.displayName}
                    errorMessage={errors.displayName?.message}
                    variant="bordered"
                />
                <Input
                    {...register('password')}
                    label="Password"
                    placeholder="Enter your password"
                    type="password"
                    isInvalid={!!errors.password}
                    errorMessage={errors.password?.message}
                    variant="bordered"
                />
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                <Button
                    type="submit"
                    color="primary"
                    className="w-full"
                    isLoading={loading}
                >
                    Login
                </Button>
            </form>
            <p className="text-center text-sm">
                Don't have an account?{' '}
                <button onClick={onSwitch} className="text-blue-500 hover:underline">
                    Sign up
                </button>
            </p>
        </div>
    );
}
