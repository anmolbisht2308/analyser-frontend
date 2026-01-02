'use client';

import { useState, useRef, useEffect } from 'react';
import { StockInput } from '@/components/analysis/StockInput';
import { AnalysisResult } from '@/components/analysis/AnalysisResult';
import { apiClient } from '@/lib/api/client';
import { Terminal, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';

export default function AnalyzePage() {
    const [isLoading, setIsLoading] = useState(false);
    const [streamData, setStreamData] = useState('');
    const [result, setResult] = useState<any>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [streamData]);

    const handleAnalyze = async (symbols: string[]) => {
        setIsLoading(true);
        setStreamData('');
        setResult(null);

        try {
            let fullContent = '';
            const stream = apiClient.analyzeStocks(symbols);

            for await (const chunk of stream) {
                fullContent += chunk;
                setStreamData((prev) => prev + chunk);
            }

            // Try to clean up markdown code blocks if present
            const jsonString = fullContent.replace(/```json\n?|```/g, '').trim();
            const parsedData = JSON.parse(jsonString);
            setResult(parsedData);
        } catch (error) {
            console.error('Analysis failed:', error);
            setStreamData((prev) => prev + '\n\n[ERROR] Failed to complete analysis.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    AI Stock Analyst
                </h2>
                <p className="text-muted-foreground">
                    Compare stocks and get AI-powered investment recommendations in real-time.
                </p>
            </div>

            <StockInput onAnalyze={handleAnalyze} isLoading={isLoading} />

            <AnimatePresence mode="wait">
                {/* Streaming Mode / Raw Output */}
                {(isLoading || (!result && streamData)) && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="w-full"
                    >
                        <Card className="bg-black text-green-400 font-mono text-sm shadow-2xl overflow-hidden border-green-900/50">
                            <CardHeader className="border-b border-green-900/50 bg-green-950/20 py-3">
                                <CardTitle className="text-sm flex items-center gap-2 text-green-500">
                                    <Terminal className="w-4 h-4" />
                                    Live Analysis Stream
                                    {isLoading && <Loader2 className="w-3 h-3 animate-spin ml-auto" />}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div
                                    ref={scrollRef}
                                    className="h-[400px] overflow-auto p-4 whitespace-pre-wrap font-mono leading-relaxed"
                                >
                                    {streamData}
                                    {isLoading && (
                                        <span className="inline-block w-2 h-4 bg-green-500 ml-1 animate-pulse" />
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {/* Structured Result */}
                {result && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <AnalysisResult data={result} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
