'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ParallaxElement } from '../animations/ParallaxElement';

const HERO_IMAGES = [
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2600&auto=format&fit=crop', // Original Warm
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2600&auto=format&fit=crop', // Coastal
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2600&auto=format&fit=crop', // Loft
    'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=2600&auto=format&fit=crop', // Modern
];

export default function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Auto-carousel effect
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000); // 5 seconds per slide
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative w-full overflow-hidden bg-carbon flex items-center" style={{ minHeight: '100dvh' }}>

            {/* Sticky Frosted Header */}
            <div className="fixed top-0 left-0 right-0 z-[100] py-4 border-b border-white/10 bg-[#0A0A0A]/80 backdrop-blur-md">
                <div className="fixed top-0 left-0 right-0 z-[100] py-4 border-b border-white/10 bg-[#0A0A0A]/80 backdrop-blur-md">
                    <div className="overflow-hidden flex flex-nowrap relative w-full">
                        {/* CSS-driven marquee (much smoother/lighter) */}
                        <div className="flex whitespace-nowrap gap-12 items-center animate-marquee will-smooth" style={{ '--duration': '30s', '--gap': '3rem' } as any}>
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="flex items-center gap-12 shrink-0">
                                    <span className="text-white font-medium tracking-[0.2em] uppercase text-[12px] md:text-[13px]">
                                        ThoughtFlowMedia Interiors
                                    </span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                                    <span className="text-white/70 font-medium tracking-[0.2em] uppercase text-[12px] md:text-[13px]">
                                        Architectural Motion
                                    </span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                                </div>
                            ))}
                        </div>
                        {/* Duplicate for seamless loop */}
                        <div className="flex whitespace-nowrap gap-12 items-center animate-marquee will-smooth" style={{ '--duration': '30s', '--gap': '3rem' } as any}>
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="flex items-center gap-12 shrink-0">
                                    <span className="text-white font-medium tracking-[0.2em] uppercase text-[12px] md:text-[13px]">
                                        ThoughtFlowMedia Interiors
                                    </span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                                    <span className="text-white/70 font-medium tracking-[0.2em] uppercase text-[12px] md:text-[13px]">
                                        Architectural Motion
                                    </span>
                                    <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Carousel */}
            <ParallaxElement speed={0.05} className="absolute inset-0 z-0">
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="absolute inset-0"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: `url("${HERO_IMAGES[currentIndex]}")`,
                            }}
                        >
                            {/* Overlay Stack */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                            <div
                                className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                                }}
                            />
                        </div>
                    </motion.div>
                </AnimatePresence>
            </ParallaxElement>

            {/* Micro-elements */}
            <div className="absolute top-32 right-32 w-[60px] h-[60px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

            {/* Content Container */}
            <div className="container relative z-10 h-full flex flex-col justify-center px-6 md:px-0">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ type: "tween", ease: [0.16, 1, 0.3, 1], duration: 0.8 }}
                        className="col-span-12 lg:col-span-8 lg:col-start-2 pt-32 pb-20 md:pt-48 md:pb-32 will-smooth" // Increased vertical padding
                    >
                        {/* Headline */}
                        <h1
                            className="text-white mb-12 font-display italic"
                            style={{
                                fontSize: 'var(--text-hero)',
                                lineHeight: 'var(--leading-hero)',
                                letterSpacing: '-0.02em',
                                fontWeight: 500, // Medium weight
                                textShadow: '0 4px 24px rgba(0,0,0,0.3)',
                            }}
                        >
                            Design That<br />Moves With You.
                        </h1>

                        {/* Subtext */}
                        <p
                            className="text-white/90 mb-14"
                            style={{
                                fontSize: 'var(--text-body-lg)',
                                lineHeight: '1.75',
                                maxWidth: '520px',
                                textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                            }}
                        >
                            Precision, craftsmanship, and architecture-driven motion for interior spaces that breathe.
                        </p>

                        {/* CTA - Responsive full width on mobile, auto on desktop */}
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-white text-black font-semibold w-full md:w-auto"
                            style={{
                                height: '48px',
                                padding: '12px 28px',
                                borderRadius: '4px',
                                fontSize: '14px',
                                fontFamily: 'var(--font-sans)',
                            }}
                        >
                            View Work →
                        </motion.button>

                        {/* Carousel Indicators */}
                        <div className="flex gap-3 mt-12 md:mt-16">
                            {HERO_IMAGES.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-1 rounded-full transition-all duration-500 ${idx === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/30'
                                        }`}
                                />
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
