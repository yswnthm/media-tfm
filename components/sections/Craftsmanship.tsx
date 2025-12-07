'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';

const blurDataURL = "data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";

const renderStages = [
    { id: 1, label: 'Wireframe', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop' },
    { id: 2, label: 'Materials', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop' },
    { id: 3, label: 'Final Render', image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1000&auto=format&fit=crop' },
];

export default function Craftsmanship() {
    const [currentStage, setCurrentStage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStage((prev) => (prev + 1) % renderStages.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="section-spacing">
            <div className="container">
                {/* Two-column split: 50/50 but with tighter spacing and better vertical alignment */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    {/* LEFT COLUMN */}
                    <motion.div
                        initial={false}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:pr-12 will-smooth"
                        style={{ opacity: 0, transform: 'translateY(30px)' }}
                    >
                        {/* H2 */}
                        <h2
                            className="text-carbon font-display italic mb-8"
                            style={{
                                fontSize: 'clamp(28px, 7vw, 56px)', // Rule: H2 Clamp
                                lineHeight: '1.1',
                                fontWeight: 500,
                            }}
                        >
                            Digital Craftsmanship
                        </h2>

                        {/* Body - Text Density Fix */}
                        <div className="max-w-[480px]"> {/* Rule: Max width 480px */}
                            <p
                                className="text-secondary mb-12 leading-[1.7]" // Rule: Leading 1.7, Increase bottom spacing
                                style={{
                                    fontSize: '16px', // Rule: Mobile Body 16px
                                }}
                            >
                                Our process combines architectural rigor with cutting-edge technology to deliver photorealistic visualizations and interactive experiences.
                            </p>

                            {/* Capabilities list */}
                            <div className="space-y-6"> {/* Rule: Increase spacing (space-y-3 -> maybe more for items? User said "Increase paragraph spacing to space-y-3". These are list items.) */}
                                <div>
                                    <h3 className="text-carbon uppercase mb-2 font-semibold text-[12px] tracking-[0.05em]">
                                        Real-Time Rendering
                                    </h3>
                                    <p className="text-tertiary text-[15px] leading-[1.7]">
                                        GPU-accelerated visualization for instant feedback.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-carbon uppercase mb-2 font-semibold text-[12px] tracking-[0.05em]">
                                        Motion Design
                                    </h3>
                                    <p className="text-tertiary text-[15px] leading-[1.7]">
                                        GSAP-powered animations for cinematic storytelling.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-carbon uppercase mb-2 font-semibold text-[12px] tracking-[0.05em]">
                                        Material Library
                                    </h3>
                                    <p className="text-tertiary text-[15px] leading-[1.7]">
                                        Physically-based materials for authentic rendering.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT COLUMN */}
                    <motion.div
                        initial={false}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        className="flex items-center justify-center will-smooth"
                        style={{ opacity: 0, scale: 0.95 }}
                    >
                        {/* Container - Mobile Aspect Ratio 3/4 */}
                        <div
                            className="relative bg-[#111] rounded-xl overflow-hidden w-full max-w-[540px] aspect-[3/4] lg:aspect-[9/7]"
                            style={{
                                boxShadow: 'inset 0 0 60px rgba(0,0,0,0.4)',
                            }}
                        >
                            {/* 3-frame render breakdown with auto-animate fade */}
                            {renderStages.map((stage, index) => (
                                <motion.div
                                    key={stage.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: currentStage === index ? 1 : 0 }}
                                    transition={{ duration: 0.8 }}
                                    className="absolute inset-0"
                                >
                                    <Image
                                        src={stage.image}
                                        alt={stage.label}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 540px"
                                        placeholder="blur"
                                        blurDataURL={blurDataURL}
                                        className="object-cover"
                                    />
                                    {/* Label overlay - Always visible? Yes. */}
                                    <div className="absolute bottom-6 left-6 z-10">
                                        <span
                                            className="text-white/80 uppercase px-3 py-1 bg-black/40 backdrop-blur-[2px] rounded-md" // Enhanced readability rule
                                            style={{
                                                fontSize: '12px',
                                                letterSpacing: '0.05em',
                                                fontWeight: 500,
                                            }}
                                        >
                                            {stage.label}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
