const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export interface ApiError {
    message: string;
    code?: number;
    stack?: string;
}

class ApiClient {
    private baseUrl: string;
    private getToken: () => string | null;

    constructor() {
        this.baseUrl = `${API_URL}/v1`;
        this.getToken = () => {
            if (typeof window !== 'undefined') {
                return localStorage.getItem('accessToken');
            }
            return null;
        };
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<T> {
        const token = this.getToken();
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            ...(options.headers as Record<string, string>),
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${this.baseUrl}${endpoint}`, {
            ...options,
            headers,
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({
                message: 'An error occurred',
            }));
            throw error;
        }

        return response.json();
    }

    // Auth endpoints
    async register(data: {
        email: string;
        password: string;
        username: string;
        phone?: string;
    }) {
        return this.request('/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async verifyOtp(data: { email: string; otp: string }) {
        return this.request('/auth/verify-otp', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async login(data: { email: string; password: string }) {
        return this.request<{
            user: any;
            tokens: { access: { token: string }; refresh: { token: string } };
        }>('/auth/login', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async logout(refreshToken: string) {
        return this.request('/auth/logout', {
            method: 'POST',
            body: JSON.stringify({ refreshToken }),
        });
    }

    async refreshTokens(refreshToken: string) {
        return this.request<{
            access: { token: string };
            refresh: { token: string };
        }>('/auth/refresh-tokens', {
            method: 'POST',
            body: JSON.stringify({ refreshToken }),
        });
    }

    async forgotPassword(email: string) {
        return this.request('/auth/forgot-password', {
            method: 'POST',
            body: JSON.stringify({ email }),
        });
    }

    async resetPassword(token: string, password: string) {
        return this.request(`/auth/reset-password?token=${token}`, {
            method: 'POST',
            body: JSON.stringify({ password }),
        });
    }

    async updatePassword(data: { oldPassword: string; newPassword: string }) {
        return this.request('/auth/update-password', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    // Stock analysis with streaming
    async* analyzeStocks(symbols: string[]): AsyncGenerator<string, void, unknown> {
        const token = this.getToken();
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${this.baseUrl}/stocks/analyze`, {
            method: 'POST',
            headers,
            body: JSON.stringify({ symbols }),
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({
                message: 'Failed to analyze stocks',
            }));
            throw error;
        }

        const reader = response.body?.getReader();
        if (!reader) {
            throw new Error('Response body is not readable');
        }

        const decoder = new TextDecoder();

        try {
            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                const chunk = decoder.decode(value, { stream: true });
                yield chunk;
            }
        } finally {
            reader.releaseLock();
        }
    }
}

export const apiClient = new ApiClient();
