'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Plus, X, BarChart2 } from 'lucide-react';

const stockSchema = z.object({
    symbol: z.string().min(1, 'Stock symbol is required').toUpperCase(),
});

type StockFormData = z.infer<typeof stockSchema>;

interface StockInputProps {
    onAnalyze: (symbols: string[]) => void;
    isLoading: boolean;
}

export function StockInput({ onAnalyze, isLoading }: StockInputProps) {
    const [symbols, setSymbols] = useState<string[]>([]);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<StockFormData>({
        resolver: zodResolver(stockSchema),
    });

    const onSubmit = (data: StockFormData) => {
        if (!symbols.includes(data.symbol)) {
            setSymbols([...symbols, data.symbol]);
            reset();
        }
    };

    const removeSymbol = (symbolToRemove: string) => {
        setSymbols(symbols.filter((s) => s !== symbolToRemove));
    };

    const handleAnalyze = () => {
        if (symbols.length >= 2) {
            onAnalyze(symbols);
        }
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart2 className="w-6 h-6 text-primary" />
                    Stock Analysis
                </CardTitle>
                <CardDescription>
                    Add at least 2 stock symbols to compare and analyze
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <form onSubmit={handleSubmit(onSubmit)} className="flex gap-4">
                    <div className="flex-1">
                        <Input
                            placeholder="Enter symbol (e.g. AAPL, RELIANCE)"
                            error={errors.symbol?.message}
                            {...register('symbol')}
                            disabled={isLoading}
                        />
                    </div>
                    <Button type="submit" variant="secondary" disabled={isLoading}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add
                    </Button>
                </form>

                <div className="flex flex-wrap gap-2 min-h-[60px] p-4 bg-muted/50 rounded-lg border border-dashed">
                    {symbols.length === 0 && (
                        <p className="w-full text-center text-muted-foreground text-sm self-center">
                            No stocks added yet. Add symbols above.
                        </p>
                    )}
                    {symbols.map((symbol) => (
                        <div
                            key={symbol}
                            className="flex items-center gap-2 bg-card border border-border px-3 py-1.5 rounded-full shadow-sm animate-in fade-in zoom-in duration-200"
                        >
                            <span className="font-semibold text-sm">{symbol}</span>
                            <button
                                onClick={() => removeSymbol(symbol)}
                                className="text-muted-foreground hover:text-destructive transition-colors"
                                disabled={isLoading}
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>

                <Button
                    className="w-full"
                    size="lg"
                    onClick={handleAnalyze}
                    disabled={symbols.length < 2 || isLoading}
                    isLoading={isLoading}
                >
                    Analyze Stocks
                </Button>
            </CardContent>
        </Card>
    );
}
