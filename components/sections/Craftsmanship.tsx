'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';

const blurDataURL = "data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";

const renderStages = [
    { id: 1, label: 'Wireframe', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop' },
    { id: 2, label: 'Materials', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop' },
    { id: 3, label: 'Final Render', image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1000&auto=format&fit=crop' },
];

export default function Craftsmanship() {
    const [currentStage, setCurrentStage] = useState(0);
    const { ref: leftRef, isVisible: leftVisible } = useScrollReveal();
    const { ref: rightRef, isVisible: rightVisible } = useScrollReveal(0.2);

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
                    <div
                        ref={leftRef}
                        className={cn(
                            "lg:pr-16 will-smooth reveal-on-scroll",
                            leftVisible && "reveal-visible"
                        )}
                    >
                        {/* H2 */}
                        <h2
                            className="text-carbon font-display italic mb-10"
                            style={{
                                fontSize: 'clamp(32px, 8vw, 64px)', // Rule: H2 Clamp
                                lineHeight: '1.1',
                                fontWeight: 400,
                            }}
                        >
                            See it before<br />it's real.
                        </h2>

                        {/* Body - Text Density Fix */}
                        <div className="max-w-[520px]"> {/* Rule: Max width 480px */}
                            <p
                                className="text-secondary leading-[1.7]" // Rule: Leading 1.7
                                style={{
                                    fontSize: '17px', // Rule: Mobile Body 16px
                                }}
                            >
                                A zero-guess process. Walk through your future home long before construction begins.
                            </p>

                            {/* Guaranteed Spacer */}
                            <div className="h-8 w-full" />

                            {/* Capabilities list */}
                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-carbon uppercase mb-3 font-medium text-[13px] tracking-[0.08em]">
                                        Instant Clarity
                                    </h3>
                                    <p className="text-tertiary text-[16px] leading-[1.8] font-light">
                                        See every shadow and reflection in real-time.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-carbon uppercase mb-3 font-medium text-[13px] tracking-[0.08em]">
                                        Visual Storytelling
                                    </h3>
                                    <p className="text-tertiary text-[16px] leading-[1.8] font-light">
                                        Understand the flow before the first brick is laid.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-carbon uppercase mb-3 font-medium text-[13px] tracking-[0.08em]">
                                        Tactile Honesty
                                    </h3>
                                    <p className="text-tertiary text-[16px] leading-[1.8] font-light">
                                        Experience real materials in their true environment.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div
                        ref={rightRef}
                        className={cn(
                            "flex items-center justify-center will-smooth reveal-on-scroll",
                            rightVisible && "reveal-visible"
                        )}
                    >
                        {/* Container - Mobile Aspect Ratio 3/4 */}
                        <div
                            className="relative bg-[#111] rounded-2xl overflow-hidden w-full max-w-[580px] aspect-[3/4] lg:aspect-[9/8] shadow-2xl shadow-black/20"
                            style={{
                                boxShadow: 'inset 0 0 60px rgba(0,0,0,0.4)',
                            }}
                        >
                            {/* 3-frame render breakdown with auto-animate fade */}
                            {renderStages.map((stage, index) => (
                                <div
                                    key={stage.id}
                                    className={cn(
                                        "absolute inset-0 transition-opacity duration-[1200ms] ease-in-out",
                                        currentStage === index ? "opacity-100" : "opacity-0"
                                    )}
                                >
                                    <Image
                                        src={stage.image}
                                        alt={stage.label}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 580px"
                                        placeholder="blur"
                                        blurDataURL={blurDataURL}
                                        className="object-cover"
                                    />
                                    {/* Label overlay - Always visible? Yes. */}
                                    <div className="absolute bottom-8 left-8 z-10">
                                        <span
                                            className="text-white/90 uppercase px-4 py-1.5 bg-black/30 backdrop-blur-md rounded-full border border-white/10" // Enhanced readability rule
                                            style={{
                                                fontSize: '11px',
                                                letterSpacing: '0.1em',
                                                fontWeight: 500,
                                            }}
                                        >
                                            {stage.label}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
