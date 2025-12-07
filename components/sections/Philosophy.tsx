'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const blurDataURL = "data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";

export default function Philosophy() {
    return (
        <section className="section-spacing">
            <div className="container overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">

                    {/* LEFT: Text Block - Left Aligned */}
                    <div className="lg:col-span-5 lg:col-start-1 flex flex-col justify-center h-full py-12 lg:py-24">
                        <motion.span
                            initial={false}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            className="text-carbon uppercase tracking-[0.05em] mb-8 block text-[13px] font-medium will-smooth"
                            style={{ opacity: 0, transform: 'translateY(20px)' }}
                        >
                            Our Philosophy
                        </motion.span>
                        <motion.h2
                            initial={false}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                            className="text-carbon font-display italic mb-12 will-smooth"
                            style={{ fontSize: 'var(--text-h2)', lineHeight: '1.1', opacity: 0, transform: 'translateY(20px)' }}
                        >
                            Spaces that<br />breathe and<br />flow.
                        </motion.h2>
                        <motion.div
                            initial={false}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                            className="space-y-8 text-secondary text-[18px] leading-[1.8] will-smooth"
                            style={{ opacity: 0, transform: 'translateY(20px)' }}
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
                            initial={false}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full overflow-hidden rounded-lg will-smooth"
                            style={{ aspectRatio: '9/10', opacity: 0, scale: 0.95 }}
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1500&auto=format&fit=crop"
                                alt="Architectural detail"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                placeholder="blur"
                                blurDataURL={blurDataURL}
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
