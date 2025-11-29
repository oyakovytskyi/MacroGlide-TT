'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input, Button } from '@heroui/react';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { registerUser } from '@/store/features/authSlice';
import { registerSchema, RegisterFormData } from '@/lib/schemas/auth';
import toast from 'react-hot-toast';

export default function RegisterForm({ onSwitch }: { onSwitch: () => void }) {
    const dispatch = useAppDispatch();
    const { loading } = useAppSelector((state) => state.auth);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormData) => {
        const result = await dispatch(registerUser(data));
        if (registerUser.fulfilled.match(result)) {
            toast.success('Account created successfully!');
        } else if (registerUser.rejected.match(result)) {
            toast.error(result.payload as string || 'Registration failed');
        }
    };

    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg dark:bg-zinc-900">
            <h2 className="text-2xl font-bold text-center">Create Account</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                    {...register('displayName')}
                    label="Username"
                    placeholder="Choose a username"
                    isInvalid={!!errors.displayName}
                    errorMessage={errors.displayName?.message}
                    variant="bordered"
                />
                <Input
                    {...register('password')}
                    label="Password"
                    placeholder="Choose a password"
                    type="password"
                    isInvalid={!!errors.password}
                    errorMessage={errors.password?.message}
                    variant="bordered"
                />
                <Button
                    type="submit"
                    color="primary"
                    className="w-full"
                    isLoading={loading}
                >
                    Sign Up
                </Button>
            </form>
            <p className="text-center text-sm">
                Already have an account?{' '}
                <button onClick={onSwitch} className="text-blue-500 hover:underline">
                    Login
                </button>
            </p>
        </div>
    );
}
