'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';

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
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* LEFT COLUMN - Sticky or Centered? "Tighter spacing" implies better grouping. */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:pr-12" // Add some padding right
                    >
                        {/* H2 - Playfair Italic 60px */}
                        <h2
                            className="text-carbon font-display italic mb-8"
                            style={{
                                fontSize: 'var(--text-h2)',
                                lineHeight: '1.0',
                                fontWeight: 500,
                            }}
                        >
                            Digital Craftsmanship
                        </h2>

                        {/* Body - Manrope 17px */}
                        <p
                            className="text-secondary mb-10" // Reduced bottom margin
                            style={{
                                fontSize: '17px',
                                lineHeight: '1.65',
                                maxWidth: '480px',
                            }}
                        >
                            Our process combines architectural rigor with cutting-edge technology to deliver photorealistic visualizations and interactive experiences.
                        </p>

                        {/* Capabilities list - Tighter spacing: 32 / 48 / 24 requested logic applied */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-carbon uppercase mb-1 font-semibold text-[13px] tracking-[0.04em]">
                                    Real-Time Rendering
                                </h3>
                                <p className="text-tertiary text-[15px] leading-relaxed">
                                    GPU-accelerated visualization for instant feedback.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-carbon uppercase mb-1 font-semibold text-[13px] tracking-[0.04em]">
                                    Motion Design
                                </h3>
                                <p className="text-tertiary text-[15px] leading-relaxed">
                                    GSAP-powered animations for cinematic storytelling.
                                </p>
                            </div>
                            <div>
                                <h3 className="text-carbon uppercase mb-1 font-semibold text-[13px] tracking-[0.04em]">
                                    Material Library
                                </h3>
                                <p className="text-tertiary text-[15px] leading-relaxed">
                                    Physically-based materials for authentic rendering.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT COLUMN - Dark Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex items-center justify-center"
                    >
                        {/* Cinematic dark container - 540×420px */}
                        <div
                            className="relative bg-[#111] rounded-xl overflow-hidden"
                            style={{
                                width: '540px',
                                height: '420px',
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
                                        className="object-cover"
                                    />
                                    {/* Label overlay */}
                                    <div className="absolute bottom-6 left-6">
                                        <span
                                            className="text-white/80 uppercase"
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
