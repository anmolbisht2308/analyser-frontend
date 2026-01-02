'use client';

import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '@/store/themeStore';
import { Button } from './Button';
import { useEffect } from 'react';

export function ThemeToggle() {
    const { theme, toggleTheme, setTheme } = useThemeStore();

    useEffect(() => {
        // Ensure theme is applied on mount
        const storedTheme = localStorage.getItem('theme-storage');
        if (storedTheme) {
            const parsed = JSON.parse(storedTheme);
            setTheme(parsed.state.theme);
        }
    }, [setTheme]);

    return (
        <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="w-10 h-10 p-0"
            aria-label="Toggle theme"
        >
            {theme === 'light' ? (
                <Moon className="h-5 w-5" />
            ) : (
                <Sun className="h-5 w-5" />
            )}
        </Button>
    );
}
