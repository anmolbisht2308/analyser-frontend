'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const registerSchema = z.object({
    username: z.string().min(3, 'Username must be at least 3 characters'),
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
    phone: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export function RegisterForm() {
    const [error, setError] = useState<string | null>(null);
    const [showOtp, setShowOtp] = useState(false);
    const { register: registerUser, verifyOtp, isLoading } = useAuthStore();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const [otp, setOtp] = useState('');
    const email = watch('email');

    const onSubmit = async (data: RegisterFormData) => {
        try {
            setError(null);
            await registerUser({
                email: data.email,
                password: data.password,
                username: data.username,
                phone: data.phone,
            });
            setShowOtp(true);
        } catch (err: any) {
            setError(err.message || 'Failed to register');
        }
    };

    const handleVerifyOtp = async () => {
        try {
            setError(null);
            await verifyOtp(email, otp);
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.message || 'Failed to verify OTP');
        }
    };

    if (showOtp) {
        return (
            <div className="w-full max-w-md space-y-8 p-8 bg-card rounded-xl shadow-lg border border-border">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-foreground">Verify Email</h2>
                    <p className="mt-2 text-muted-foreground">
                        Enter the code sent to {email}
                    </p>
                </div>

                <div className="space-y-6">
                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900 rounded-lg">
                            {error}
                        </div>
                    )}

                    <Input
                        label="OTP Code"
                        type="text"
                        placeholder="123456"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        maxLength={6}
                        className="text-center text-2xl tracking-widest"
                    />

                    <Button
                        onClick={handleVerifyOtp}
                        className="w-full"
                        size="lg"
                        isLoading={isLoading}
                    >
                        Verify Account
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md space-y-8 p-8 bg-card rounded-xl shadow-lg border border-border">
            <div className="text-center">
                <h2 className="text-3xl font-bold text-foreground">Create Account</h2>
                <p className="mt-2 text-muted-foreground">Join the stock analysis platform</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {error && (
                    <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900 rounded-lg">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <Input
                        label="Username"
                        type="text"
                        placeholder="johndoe"
                        error={errors.username?.message}
                        {...register('username')}
                    />

                    <Input
                        label="Email"
                        type="email"
                        placeholder="you@example.com"
                        error={errors.email?.message}
                        {...register('email')}
                    />

                    <Input
                        label="Phone (Optional)"
                        type="tel"
                        placeholder="+91..."
                        error={errors.phone?.message}
                        {...register('phone')}
                    />

                    <Input
                        label="Password"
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
                </div>

                <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    isLoading={isLoading}
                >
                    Create Account
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Link
                        href="/login"
                        className="font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                        Sign in
                    </Link>
                </p>
            </form>
        </div>
    );
}
