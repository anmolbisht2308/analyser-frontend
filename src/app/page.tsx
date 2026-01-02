'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { BarChart2, Zap, Shield, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.2 } }
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navbar */}
      <nav className="border-b bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent flex items-center gap-2"
          >
            <BarChart2 className="text-primary w-8 h-8" />
            StockAnalyzer
          </motion.div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-t from-secondary/5 to-transparent -z-10" />

        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="flex flex-col lg:flex-row items-center gap-12"
          >
            <div className="lg:w-1/2 space-y-8">
              <motion.h1
                variants={fadeIn}
                className="text-5xl lg:text-7xl font-bold leading-tight"
              >
                Master the Market with <span className="text-primary">AI-Powered</span> Insights
              </motion.h1>

              <motion.p variants={fadeIn} className="text-xl text-muted-foreground leading-relaxed">
                Get real-time, comprehensive stock analysis tailored for the Indian market.
                Compare stocks, identify winners, and minimize risks instantly.
              </motion.p>

              <motion.div variants={fadeIn} className="flex gap-4">
                <Link href="/register">
                  <Button size="lg" className="text-lg px-8 shadow-primary/25 shadow-xl">
                    Start Analyzing Free <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="#features">
                  <Button variant="outline" size="lg" className="text-lg px-8">
                    See How It Works
                  </Button>
                </Link>
              </motion.div>

              <motion.div variants={fadeIn} className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs font-bold">
                      U{i}
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <span className="font-bold text-primary">10,000+</span> investors trust us
                  <div className="text-muted-foreground">Joined in the last month</div>
                </div>
              </motion.div>
            </div>

            <motion.div
              variants={fadeIn}
              className="lg:w-1/2 w-full relative"
            >
              <div className="relative z-10 bg-card border rounded-2xl shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-4 mb-6 border-b pb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <div className="font-mono text-sm text-muted-foreground ml-auto">ai_analysis.json</div>
                </div>
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex items-center gap-2 text-green-500">
                    <CheckCircle className="w-4 h-4" />
                    <span>Analysis Complete</span>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="text-primary font-bold mb-2">Winner: RELIANCE</div>
                    <div className="text-muted-foreground">
                      Strong fundamentals with 15% YoY growth.
                      Dominant market position in retail and digital services.
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-primary/20 rounded-full w-3/4" />
                    <div className="h-2 bg-primary/20 rounded-full w-1/2" />
                    <div className="h-2 bg-primary/20 rounded-full w-5/6" />
                  </div>
                </div>
              </div>

              {/* Background Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-3xl -z-10 rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose StockAnalyzer?</h2>
            <p className="text-lg text-muted-foreground">
              We combine advanced LLM technology with deep financial data to give you the edge.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="w-10 h-10 text-yellow-500" />}
              title="Instant Analysis"
              description="Get comprehensive reports in seconds. Streaming technology ensures zero lag experience."
            />
            <FeatureCard
              icon={<Shield className="w-10 h-10 text-blue-500" />}
              title="Risk Assessment"
              description="Detailed risk analysis for every stock. Understand the downsides before you invest."
            />
            <FeatureCard
              icon={<TrendingUp className="w-10 h-10 text-green-500" />}
              title="Comparison Engine"
              description="Compare up to 5 stocks side-by-side. Use pros/cons lists to make informed decisions."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8">Ready to Invest Smarter?</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Join thousands of Indian investors who are making data-driven decisions every day.
          </p>
          <Link href="/register">
            <Button size="lg" className="h-16 px-10 text-xl rounded-full">
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-card">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-bold text-primary">
              <BarChart2 /> StockAnalyzer
            </div>
            <p className="text-muted-foreground">
              Empowering Indian investors with AI-driven insights.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Features</Link></li>
              <li><Link href="#" className="hover:text-primary">Pricing</Link></li>
              <li><Link href="#" className="hover:text-primary">API</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">About</Link></li>
              <li><Link href="#" className="hover:text-primary">Blog</Link></li>
              <li><Link href="#" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-12 pt-8 border-t text-center text-muted-foreground">
          © 2024 StockAnalyzer. Made with ❤️ in India.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-8 bg-card border rounded-xl shadow-lg hover:shadow-xl transition-all"
    >
      <div className="mb-6 p-4 bg-muted rounded-full w-fit">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}
