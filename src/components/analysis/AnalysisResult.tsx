'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle } from 'lucide-react';

interface AnalysisResultData {
    winner: string;
    analysis: Array<{
        symbol: string;
        metrics: Record<string, any>;
        pros: string[];
        cons: string[];
    }>;
    reasoning: string;
    riskAnalysis: string;
}

interface AnalysisResultProps {
    data: AnalysisResultData;
}

export function AnalysisResult({ data }: AnalysisResultProps) {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6 w-full"
        >
            {/* Winner Card */}
            <motion.div variants={item}>
                <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-primary">
                            <CheckCircle className="w-6 h-6" />
                            Recommended Winner: {data.winner}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-lg leading-relaxed">{data.reasoning}</p>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Comparison Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                {data.analysis.map((stock) => (
                    <motion.div key={stock.symbol} variants={item}>
                        <Card className={data.winner === stock.symbol ? 'border-primary shadow-lg' : ''}>
                            <CardHeader>
                                <CardTitle className="flex justify-between items-center">
                                    <span>{stock.symbol}</span>
                                    {data.winner === stock.symbol && (
                                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Winner</span>
                                    )}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    {Object.entries(stock.metrics).map(([key, value]) => (
                                        <div key={key} className="bg-muted p-2 rounded">
                                            <span className="text-muted-foreground block text-xs uppercase">{key}</span>
                                            <span className="font-mono font-medium">{String(value)}</span>
                                        </div>
                                    ))}
                                </div>

                                <div>
                                    <h4 className="flex items-center gap-2 font-semibold text-green-600 mb-2">
                                        <TrendingUp className="w-4 h-4" /> Pros
                                    </h4>
                                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                        {stock.pros.map((pro, i) => (
                                            <li key={i}>{pro}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="flex items-center gap-2 font-semibold text-red-600 mb-2">
                                        <TrendingDown className="w-4 h-4" /> Cons
                                    </h4>
                                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                        {stock.cons.map((con, i) => (
                                            <li key={i}>{con}</li>
                                        ))}
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Risk Analysis */}
            <motion.div variants={item}>
                <Card className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-orange-700 dark:text-orange-400">
                            <AlertCircle className="w-6 h-6" />
                            Risk Analysis
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/90">{data.riskAnalysis}</p>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
