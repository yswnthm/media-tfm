'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Philosophy() {
    return (
        <section className="section-spacing">
            <div className="container overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">

                    {/* LEFT: Text Block - Left Aligned */}
                    <div className="lg:col-span-5 lg:col-start-1 flex flex-col justify-center h-full py-12 lg:py-24">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-carbon uppercase tracking-[0.05em] mb-8 block text-[13px] font-medium"
                        >
                            Our Philosophy
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-carbon font-display italic mb-12"
                            style={{ fontSize: 'var(--text-h2)', lineHeight: '1.1' }}
                        >
                            Spaces that<br />breathe and<br />flow.
                        </motion.h2>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="space-y-8 text-secondary text-[18px] leading-[1.8]"
                        >
                            <p>
                                We believe architecture is not static. It is a living, breathing entity that shapes how you feel, move, and interact.
                            </p>
                            <p>
                                Our process strips away the unnecessary, focusing on light, volume, and honest materials. We don't just decorate rooms; we choreograph spatial experiences.
                            </p>
                        </motion.div>
                    </div>

                    {/* RIGHT: Image Block (Wider) */}
                    <div className="lg:col-span-6 lg:col-start-7 lg:mt-0 mt-12">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.0 }}
                            className="relative w-full h-[800px] overflow-hidden rounded-lg" // Increased height
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1500&auto=format&fit=crop"
                                alt="Architectural detail"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                className="object-cover rounded-md"
                                style={{
                                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
                                }}
                            />
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
}
