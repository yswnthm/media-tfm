'use client';

import { motion } from 'framer-motion';

export default function Philosophy() {
    return (
        <section className="section-spacing bg-white relative overflow-hidden">
            <div className="container">
                {/* Grid Layout: 4 columns left, 8 columns right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
                    {/* LEFT - 4 columns (Title) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-4"
                    >
                        <h2
                            className="text-carbon font-display italic mb-6 lg:mb-0"
                            style={{
                                fontSize: 'var(--text-h2)',
                                lineHeight: '1.0',
                                letterSpacing: '-0.02em',
                                fontWeight: 500,
                            }}
                        >
                            Spatial narratives<br />
                            for modern living.
                        </h2>
                    </motion.div>

                    {/* RIGHT - 8 columns (Content) */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="lg:col-span-8 flex flex-col"
                    >
                        {/* Body Paragraph */}
                        <p
                            className="text-[#444] mb-12"
                            style={{
                                fontSize: 'var(--text-body-lg)',
                                lineHeight: '1.65',
                                maxWidth: '640px', /* Wider text block */
                            }}
                        >
                            We craft immersive interior experiences that blend architectural precision with motion-first storytelling. Every space is designed to breathe, evolve, and resonate with the people who inhabit it.
                        </p>

                        {/* Architectural Photo - Aligned to grid */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative w-full max-w-[800px]" /* Expanded width */
                            style={{
                                height: '400px',
                            }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1500&auto=format&fit=crop"
                                alt="Architectural detail"
                                className="w-full h-full object-cover rounded-md"
                                style={{
                                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
                                }}
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
