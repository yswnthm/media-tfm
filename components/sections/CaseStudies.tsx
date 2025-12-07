'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const blurDataURL = "data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";

const caseStudies = [
    {
        id: 1,
        number: '01',
        title: 'Scandinavian Serenity',
        client: 'Private Residence',
        year: '2024',
        location: 'Copenhagen',
        description:
            'A minimalist approach to Nordic design, emphasizing natural light, organic materials, and spatial flow. The project transforms a traditional apartment into a contemporary sanctuary.',
        image:
            'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=2000&auto=format&fit=crop',
    },
    {
        id: 2,
        number: '02',
        title: 'Industrial Elegance',
        client: 'Urban Loft',
        year: '2024',
        location: 'Brooklyn',
        description:
            'Blending raw industrial elements with refined finishes, this loft renovation celebrates exposed structure while introducing warmth through carefully curated materials and lighting.',
        image:
            'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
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
            className="relative will-smooth"
            style={{
                // Optimizing padding for mobile vs desktop
                paddingTop: index === 0 ? '80px' : '60px',
                paddingBottom: index === caseStudies.length - 1 ? '120px' : '40px', // Rule: Section bottom margin 40px
            }}
        >
            <div className="container" style={{ maxWidth: '1600px' }}> {/* Removed fixed padding, relying on container px */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* TEXT COLUMN */}
                    <div className="lg:col-span-4 lg:sticky lg:top-48 z-10 lg:order-1 order-2 gap-8">
                        <motion.div
                            initial={false}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="will-smooth"
                            style={{ opacity: 0, transform: 'translateY(20px)' }}
                        >
                            <span className="text-tertiary uppercase block mb-6 font-sans text-[12px] tracking-[0.05em]">
                                CASE STUDY {study.number}
                            </span>

                            <h2
                                className="text-carbon font-display italic break-words mb-4"
                                style={{
                                    fontSize: 'clamp(28px, 7vw, 56px)', // Rule: H2 clamp + Desktop size
                                    lineHeight: '1.0',
                                    fontWeight: 500,
                                    maxWidth: '90%' // Rule: Max width 90%
                                }}
                            >
                                {study.title}
                            </h2>

                            {/* Metadata */}
                            <div className="space-y-2 mb-8 w-full max-w-full lg:max-w-[320px]"> {/* Rule: Metadata spacing 8px ~ gap-2 */}
                                <div className="flex justify-between border-b border-[#E5E5E5] pb-2">
                                    <span className="text-tertiary uppercase text-[12px] tracking-[0.05em]">Client</span>
                                    <span className="text-carbon text-[13px]">{study.client}</span>
                                </div>
                                <div className="flex justify-between border-b border-[#E5E5E5] pb-2">
                                    <span className="text-tertiary uppercase text-[12px] tracking-[0.05em]">Year</span>
                                    <span className="text-carbon text-[13px]">{study.year}</span>
                                </div>
                                <div className="flex justify-between border-b border-[#E5E5E5] pb-2">
                                    <span className="text-tertiary uppercase text-[12px] tracking-[0.05em]">Location</span>
                                    <span className="text-carbon text-[13px]">{study.location}</span>
                                </div>
                            </div>

                            {/* Description */}
                            <p
                                className="text-secondary mb-8 leading-[1.65]"
                                style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '16px', // Rule: Body 16px
                                    marginTop: '16px' // Rule: Description indent mt-4? Wait, user said "indent slightly... add mt-4". Indent usually means margin-left. But "add mt-4" implies margin-top separation from metadata.
                                }}
                            >
                                {study.description}
                            </p>

                            <button className="tfm-button mt-8">
                                View Full Project
                            </button>
                        </motion.div>
                    </div>

                    {/* IMAGE COLUMN */}
                    <div className="lg:col-span-8 lg:order-2 order-1">
                        <motion.div
                            initial={false}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="relative w-full rounded-xl overflow-hidden will-smooth aspect-[3/4] lg:aspect-[4/3]" // Rule: aspect 3/4 on mobile
                            style={{ opacity: 0, scale: 0.95 }} // Removed y: imageYparallax because on mobile layout shift is risky with parallax? User said "Kill All Layout Shifts". I will keep parallax ONLY if it doesn't break aspect ratio layout.
                        // However, user said "Full-width images must include aspect-ratio: 3/4". 
                        >
                            <Image
                                src={study.image}
                                alt={study.title}
                                fill
                                sizes="(max-width: 1024px) 100vw, 66vw"
                                placeholder="blur"
                                blurDataURL={blurDataURL}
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
