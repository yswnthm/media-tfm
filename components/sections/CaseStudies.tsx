'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const caseStudies = [
    {
        id: 1,
        number: '01',
        title: 'Scandinavian Serenity',
        client: 'Private Residence',
        year: '2024',
        location: 'Copenhagen',
        description: 'A minimalist approach to Nordic design, emphasizing natural light, organic materials, and spatial flow. The project transforms a traditional apartment into a contemporary sanctuary.',
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=2000&auto=format&fit=crop',
    },
    {
        id: 2,
        number: '02',
        title: 'Industrial Elegance',
        client: 'Urban Loft',
        year: '2024',
        location: 'Brooklyn',
        description: 'Blending raw industrial elements with refined finishes, this loft renovation celebrates exposed structure while introducing warmth through carefully curated materials and lighting.',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
    },
];

function CaseStudyBlock({ study, index }: { study: typeof caseStudies[0]; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

    return (
        <div
            ref={ref}
            className="relative"
            style={{
                minHeight: '1000px', // Reduced height per spec
                paddingTop: '160px', // Reduced top gap
                paddingBottom: index === caseStudies.length - 1 ? '160px' : '0',
            }}
        >
            <div className="container" style={{ maxWidth: '1600px', paddingLeft: '80px', paddingRight: '80px' }}> {/* Wider container override for 70% fill feel */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* LEFT PANEL - Sticky text block (4 columns) */}
                    <div className="lg:col-span-4 lg:sticky lg:top-48 z-10">
                        {/* Label */}
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-tertiary uppercase block mb-4"
                            style={{
                                fontSize: '12px',
                                letterSpacing: '0.05em',
                                fontFamily: 'var(--font-sans)',
                            }}
                        >
                            CASE STUDY {study.number}
                        </motion.span>

                        {/* Title - Responsive Playfair */}
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-carbon font-display italic mb-6 break-words"
                            style={{
                                fontSize: 'clamp(42px, 5vw, 58px)', // More aggressive clamp for mobile
                                lineHeight: '1.0',
                                fontWeight: 500,
                            }}
                        >
                            {study.title}
                        </motion.h2>

                        {/* Metadata row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="space-y-3 mb-8 w-full max-w-[320px]"
                        >
                            <div className="flex justify-between border-b border-[#E5E5E5] pb-2">
                                <span className="text-tertiary uppercase text-[12px] tracking-wider">Client</span>
                                <span className="text-carbon text-[13px]">{study.client}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#E5E5E5] pb-2">
                                <span className="text-tertiary uppercase text-[12px] tracking-wider">Year</span>
                                <span className="text-carbon text-[13px]">{study.year}</span>
                            </div>
                            <div className="flex justify-between border-b border-[#E5E5E5] pb-2">
                                <span className="text-tertiary uppercase text-[12px] tracking-wider">Location</span>
                                <span className="text-carbon text-[13px]">{study.location}</span>
                            </div>
                        </motion.div>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="text-secondary mb-8 text-[16px] lg:text-[17px] leading-[1.65]"
                            style={{ maxWidth: '100%', fontFamily: 'var(--font-sans)' }} // 100% max width for mobile
                        >
                            {study.description}
                        </motion.p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-transparent border border-black text-black px-8 py-4 rounded-full text-[13px] uppercase tracking-wider font-medium hover:bg-black hover:text-white transition-all shadow-sm hover:shadow-md"
                        >
                            View Full Project
                        </motion.button>
                    </div>

                    {/* RIGHT - Full-height image (8 columns) */}
                    <div className="lg:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            style={{ y: imageY }}
                            className="relative w-full h-[700px] rounded-xl overflow-hidden"
                        >
                            <Image
                                src={study.image}
                                alt={study.title}
                                fill
                                sizes="(max-width: 1024px) 100vw, 66vw"
                                className="object-cover"
                            />
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function CaseStudies() {
    return (
        <section className="relative">
            {caseStudies.map((study, index) => (
                <CaseStudyBlock key={study.id} study={study} index={index} />
            ))}
        </section>
    );
}
