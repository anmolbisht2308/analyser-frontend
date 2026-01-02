import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';

// Load fonts
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins'
});

export const metadata: Metadata = {
  title: {
    default: 'StockAnalyzer - AI-Powered Indian Stock Analysis',
    template: '%s | StockAnalyzer'
  },
  description: 'AI-driven stock analysis platform for Indian investors. Get real-time insights, risk assessments, and comparison tools.',
  keywords: ['Stock Analysis', 'AI Stocks', 'Indian Market', 'NSE', 'BSE', 'Investment', 'Finance'],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://stockanalyzer.in',
    title: 'StockAnalyzer - AI-Powered Indian Stock Analysis',
    description: 'Master the market with AI-powered insights.',
    siteName: 'StockAnalyzer',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'StockAnalyzer',
    description: 'Master the market with AI-powered insights.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme-storage')) {
                  const theme = JSON.parse(localStorage.getItem('theme-storage')).state.theme;
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={cn(inter.variable, poppins.variable, "antialiased bg-background text-foreground min-h-screen")}>
        {children}
      </body>
    </html>
  );
}

