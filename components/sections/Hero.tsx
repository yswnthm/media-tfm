'use client';

import { motion } from 'framer-motion';
import { ParallaxElement } from '../animations/ParallaxElement';

export default function Hero() {
    return (
        <section className="relative w-full overflow-hidden bg-carbon flex items-center" style={{ minHeight: '1000px' }}>
            {/* Full-Bleed Cinematic Background with Parallax */}
            <ParallaxElement speed={0.05} className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: 'url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2600&auto=format&fit=crop")',
                    }}
                >
                    {/* Darker black gradient overlay (20-25% from bottom to top for better contrast) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

                    {/* Micro-grain overlay */}
                    <div
                        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
                        style={{
                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                        }}
                    />
                </div>
            </ParallaxElement>

            {/* Micro-elements */}
            <div className="absolute top-32 right-32 w-[60px] h-[60px] bg-white/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute left-[200px] top-[40%] w-[1px] h-32 bg-white/10 pointer-events-none hidden lg:block" />

            {/* Content - Left-aligned to Grid Column 2 (using grid container for precision) */}
            <div className="container relative z-10 h-full flex flex-col justify-center">
                <div className="grid grid-cols-12 gap-6 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="col-span-12 lg:col-span-8 lg:col-start-2"
                    >
                        {/* Headline - Playfair Display Italic 96px */}
                        <h1
                            className="text-white mb-10 font-display italic"
                            style={{
                                fontSize: 'var(--text-hero)',
                                lineHeight: '0.92',
                                letterSpacing: '-0.03em',
                                fontWeight: 600,
                            }}
                        >
                            Design That<br />Moves With You.
                        </h1>

                        {/* Subtext - Manrope 18px */}
                        <p
                            className="text-[#F1F1F1] mb-12"
                            style={{
                                fontSize: 'var(--text-body-lg)',
                                lineHeight: '1.65',
                                maxWidth: '480px',
                                opacity: 0.9,
                            }}
                        >
                            Precision, craftsmanship, and architecture-driven motion for interior spaces that breathe.
                        </p>

                        {/* CTA Button - Exact Figma Specs */}
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-[#0A0A0A] text-white font-semibold"
                            style={{
                                height: '48px',
                                padding: '12px 24px',
                                borderRadius: '6px',
                                fontSize: '14px',
                                fontFamily: 'var(--font-sans)',
                            }}
                        >
                            View Work →
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
