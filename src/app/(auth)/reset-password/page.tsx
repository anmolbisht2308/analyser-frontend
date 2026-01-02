'use client';

import { useState, Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

const resetPasswordSchema = z
    .object({
        password: z.string().min(8, 'Password must be at least 8 characters'),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ["confirmPassword"],
    });

type ResetPasswordData = z.infer<typeof resetPasswordSchema>;

function ResetPasswordForm() {
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const { resetPassword, isLoading } = useAuthStore();
    const searchParams = useSearchParams();
    const token = searchParams.get('token');

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetPasswordData>({
        resolver: zodResolver(resetPasswordSchema),
    });

    const onSubmit = async (data: ResetPasswordData) => {
        if (!token) {
            setError('Invalid or missing reset token');
            return;
        }
        try {
            setError(null);
            await resetPassword(token, data.password);
            setSuccess(true);
        } catch (err: any) {
            setError(err.message || 'Failed to reset password');
        }
    };

    if (success) {
        return (
            <div className="w-full max-w-md space-y-8 p-8 bg-card rounded-xl shadow-lg border border-border">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-foreground">Password Reset</h2>
                    <p className="mt-2 text-muted-foreground">
                        Your password has been successfully reset.
                    </p>
                </div>
                <div className="pt-4">
                    <Link href="/login">
                        <Button className="w-full" size="lg">
                            Sign In
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    if (!token) {
        return (
            <div className="w-full max-w-md space-y-8 p-8 bg-card rounded-xl shadow-lg border border-border">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-destructive">Invalid Link</h2>
                    <p className="mt-2 text-muted-foreground">
                        This password reset link is invalid or has expired.
                    </p>
                </div>
                <div className="pt-4">
                    <Link href="/forgot-password">
                        <Button className="w-full" variant="outline" size="lg">
                            Request New Link
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md space-y-8 p-8 bg-card rounded-xl shadow-lg border border-border">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-foreground">Reset Password</h2>
                <p className="mt-2 text-muted-foreground">
                    Enter your new password below
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {error && (
                    <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900 rounded-lg">
                        {error}
                    </div>
                )}

                <Input
                    label="New Password"
                    type="password"
                    placeholder="••••••••"
                    error={errors.password?.message}
                    {...register('password')}
                />

                <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="••••••••"
                    error={errors.confirmPassword?.message}
                    {...register('confirmPassword')}
                />

                <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    isLoading={isLoading}
                >
                    Reset Password
                </Button>
            </form>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ResetPasswordForm />
        </Suspense>
    );
}
