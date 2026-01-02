import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { apiClient } from '@/lib/api/client';

interface User {
    id: string;
    email: string;
    username: string;
    phone?: string;
    isEmailVerified: boolean;
}

interface AuthState {
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    isLoading: boolean;
    error: string | null;

    // Actions
    setUser: (user: User | null) => void;
    setTokens: (accessToken: string, refreshToken: string) => void;
    login: (email: string, password: string) => Promise<void>;
    register: (data: {
        email: string;
        password: string;
        username: string;
        phone?: string;
    }) => Promise<void>;
    verifyOtp: (email: string, otp: string) => Promise<void>;
    logout: () => Promise<void>;
    forgotPassword: (email: string) => Promise<void>;
    resetPassword: (token: string, password: string) => Promise<void>;
    updatePassword: (oldPassword: string, newPassword: string) => Promise<void>;
    clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            user: null,
            accessToken: null,
            refreshToken: null,
            isLoading: false,
            error: null,

            setUser: (user) => set({ user }),

            setTokens: (accessToken, refreshToken) => {
                set({ accessToken, refreshToken });
                if (typeof window !== 'undefined') {
                    localStorage.setItem('accessToken', accessToken);
                    localStorage.setItem('refreshToken', refreshToken);
                }
            },

            login: async (email, password) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await apiClient.login({ email, password });
                    const { user, tokens } = response;

                    get().setTokens(tokens.access.token, tokens.refresh.token);
                    set({ user, isLoading: false });
                } catch (error: any) {
                    set({ error: error.message || 'Login failed', isLoading: false });
                    throw error;
                }
            },

            register: async (data) => {
                set({ isLoading: true, error: null });
                try {
                    await apiClient.register(data);
                    set({ isLoading: false });
                } catch (error: any) {
                    set({ error: error.message || 'Registration failed', isLoading: false });
                    throw error;
                }
            },

            verifyOtp: async (email, otp) => {
                set({ isLoading: true, error: null });
                try {
                    const response: any = await apiClient.verifyOtp({ email, otp });
                    const { user, tokens } = response;

                    get().setTokens(tokens.access.token, tokens.refresh.token);
                    set({ user, isLoading: false });
                } catch (error: any) {
                    set({ error: error.message || 'OTP verification failed', isLoading: false });
                    throw error;
                }
            },

            logout: async () => {
                const { refreshToken } = get();
                if (refreshToken) {
                    try {
                        await apiClient.logout(refreshToken);
                    } catch (error) {
                        console.error('Logout error:', error);
                    }
                }

                if (typeof window !== 'undefined') {
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('refreshToken');
                }

                set({ user: null, accessToken: null, refreshToken: null });
            },

            forgotPassword: async (email) => {
                set({ isLoading: true, error: null });
                try {
                    await apiClient.forgotPassword(email);
                    set({ isLoading: false });
                } catch (error: any) {
                    set({ error: error.message || 'Failed to send reset email', isLoading: false });
                    throw error;
                }
            },

            resetPassword: async (token, password) => {
                set({ isLoading: true, error: null });
                try {
                    await apiClient.resetPassword(token, password);
                    set({ isLoading: false });
                } catch (error: any) {
                    set({ error: error.message || 'Failed to reset password', isLoading: false });
                    throw error;
                }
            },

            updatePassword: async (oldPassword, newPassword) => {
                set({ isLoading: true, error: null });
                try {
                    await apiClient.updatePassword({ oldPassword, newPassword });
                    set({ isLoading: false });
                } catch (error: any) {
                    set({ error: error.message || 'Failed to update password', isLoading: false });
                    throw error;
                }
            },

            clearError: () => set({ error: null }),
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                user: state.user,
                accessToken: state.accessToken,
                refreshToken: state.refreshToken,
            }),
        }
    )
);
