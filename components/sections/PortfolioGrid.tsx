'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const blurDataURL = "data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";

const workItems = [
    {
        id: 1,
        title: 'Modern Minimalist Residence',
        location: 'Pune, India',
        year: '2024',
        category: 'Residential',
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1500&auto=format&fit=crop',
        type: 'hero',
    },
    {
        id: 2,
        title: 'Urban Loft Transformation',
        location: 'Mumbai, India',
        year: '2023',
        category: 'Renovation',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1500&auto=format&fit=crop',
        type: 'standard',
    },
    {
        id: 3,
        title: 'Coastal Villa Retreat',
        location: 'Alibaug, India',
        year: '2024',
        category: 'Residential',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1500&auto=format&fit=crop',
        type: 'standard',
    },
];

const caseStudyPreview = {
    id: 4,
    title: 'The Light House',
    location: 'Bangalore, India',
    year: '2024',
    category: 'Architecture',
    description:
        'A study in natural light and shadow, transforming a compact urban plot into a breathing sanctuary.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2600&auto=format&fit=crop',
};

export default function PortfolioGrid() {
    return (
        <section className="section-spacing">
            <div className="container relative" style={{ maxWidth: '1440px' }}>

                {/* HEADER */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16 lg:mb-24 relative items-end">
                    <div className="absolute left-[calc(33.333%+12px)] top-0 bottom-0 w-[1px] bg-[#E5E5E5] hidden lg:block" />

                    <div className="lg:col-span-4 lg:pr-12">
                        <motion.h2
                            initial={false}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            className="text-carbon font-display italic will-smooth"
                            style={{
                                fontSize: 'var(--text-h2)',
                                lineHeight: '1.0',
                                fontWeight: 500,
                                opacity: 0,
                                transform: 'translateY(20px)'
                            }}
                        >
                            Selected<br />Work
                        </motion.h2>
                    </div>

                    <div className="lg:col-span-6 lg:col-start-5 pl-0 lg:pl-12 border-l lg:border-l-0 border-[#E5E5E5] pt-6 lg:pt-0">
                        <motion.p
                            initial={false}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                            className="text-secondary will-smooth"
                            style={{ fontSize: 'var(--text-body-lg)', maxWidth: '420px', opacity: 0, transform: 'translateY(20px)' }}
                        >
                            A curated collection of interior spaces showcasing our approach to design, materiality, and spatial storytelling.
                        </motion.p>
                    </div>
                </div>

                {/* GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 lg:mb-32">

                    <div className="lg:col-span-8">
                        <ProjectCard project={workItems[0]} aspectRatio="6/5" isHero />
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-12">
                        <ProjectCard project={workItems[1]} aspectRatio="6/5" />
                        <ProjectCard project={workItems[2]} aspectRatio="6/5" />
                    </div>
                </div>

                {/* FULL-WIDTH CASE STUDY PREVIEW */}
                <motion.div
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full relative group cursor-pointer overflow-hidden rounded-xl will-smooth aspect-[3/4] lg:aspect-[21/9]"
                    style={{ opacity: 0, transform: 'translateY(30px)' }}
                >
                    <div className="absolute inset-0">
                        <Image
                            src={caseStudyPreview.image}
                            alt={caseStudyPreview.title}
                            fill
                            sizes="100vw"
                            placeholder="blur"
                            blurDataURL={blurDataURL}
                            className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                            style={{ objectPosition: 'center 30%' }}
                        />
                        {/* Mobile Overlay (Always visible) + Desktop Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 lg:bg-black/20 lg:group-hover:bg-black/30 transition-colors duration-500 backdrop-blur-[2px] lg:backdrop-blur-none" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-6 lg:bottom-16 lg:left-16 lg:right-auto lg:p-0 text-white max-w-full lg:max-w-[600px] flex flex-col items-start">
                        <span className="text-[12px] uppercase tracking-[0.05em] font-medium mb-3 block opacity-90 lg:text-[13px] lg:tracking-[0.08em]">
                            Featured Case Study
                        </span>

                        <h3 className="font-display italic text-white leading-[1.0] mb-4 break-words" style={{ fontSize: 'clamp(28px, 7vw, 56px)' }}>
                            {caseStudyPreview.title}
                        </h3>

                        <p className="text-white/90 text-[16px] lg:text-[18px] leading-relaxed mb-6 lg:mb-8 lg:max-w-[480px]">
                            {caseStudyPreview.description}
                        </p>

                        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 w-full lg:w-auto">
                            <div className="flex gap-4 text-[12px] uppercase tracking-[0.05em] opacity-80 lg:border-l lg:border-white/40 lg:pl-4">
                                <span>{caseStudyPreview.location}</span>
                                <span>{caseStudyPreview.year}</span>
                            </div>

                            <button className="tfm-button tfm-button-light mt-2 lg:mt-0">
                                Read Story
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function ProjectCard({ project, aspectRatio, isHero = false }: { project: any, aspectRatio: string, isHero?: boolean }) {
    // Convert generic aspect ratio string "6/5" to CSS variable or just use strict mobile override
    const mobileAspectRatio = '3/4';

    return (
        <motion.div
            initial={false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group cursor-pointer flex flex-col gap-0 will-smooth" // Removed gap-4, handling via padding
            style={{ opacity: 0, transform: 'translateY(30px)' }}
        >
            {/* IMAGE */}
            <div
                className="relative overflow-hidden rounded-xl w-full aspect-[3/4] lg:aspect-auto"
                style={{ '--aspect-desktop': aspectRatio } as any}
            >
                {/* Desktop Aspect Ratio via style, Mobile overridden by class */}
                <div className="hidden lg:block w-full h-full" style={{ aspectRatio }} />

                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    placeholder="blur"
                    blurDataURL={blurDataURL}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.04]"
                />

                {/* HOVER BUTTON (Desktop only or visible on touch?) User said "Mobile Overlay... bg-black/40". 
                    But this is ProjectCard. "Modern Minimalist Residence" metadata is broken.
                    I will assume ProjectCard doesn't have text OVERLAY by default, only on hover?
                    Wait, "Modern Minimalist Residence" is below the image in the current design.
                    "Metadata cluster spacing: 8px".
                    The user complained about metadata spacing.
                */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none lg:pointer-events-auto">
                    <span className="tfm-button tfm-button-light translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                        View Project
                    </span>
                </div>
            </div>

            {/* METADATA */}
            <div className="flex flex-col mt-4 lg:mt-2">
                {/* Title */}
                <div className="flex flex-col lg:flex-row lg:items-baseline lg:justify-between border-b lg:border-b border-[#E5E5E5] pb-3 mb-3 lg:mb-1">
                    <h3
                        className="text-carbon font-medium group-hover:text-black transition-colors mb-2 lg:mb-0"
                        style={{ fontSize: 'clamp(20px, 5vw, 24px)' }}
                    // isHero logic? "H2 -> clamp(28px...)" applies to section titles. Project titles? 
                    // User said "H2 -> clamp", ProjectCard uses h3. 
                    // Assuming ProjectCard title size should be readable.
                    >
                        {project.title}
                    </h3>

                    {/* View Arrow - Hidden on mobile, moved below? User said "Remove right-aligned View -> on mobile; move below title"
                        Actually, if I just hide it here and maybe not add it back? "Move below title".
                        I'll add it to the bottom metadata row or just hide it if it's redundant.
                        "View Project" button is on image hover.
                        I will hide it on mobile.
                    */}
                    <span className="hidden lg:block text-tertiary text-[12px] uppercase tracking-[0.05em] font-medium transform translate-x-[-4px] group-hover:translate-x-0 transition-transform duration-300">
                        View →
                    </span>
                </div>

                {/* Info Row: Stacked on mobile? "Metadata rows must align vertically on mobile (currently broken)"
                    "Align metadata vertically... Add gap-2... Add bottom margin mb-3"
                    Wait, "Modern Minimalist Residence" is this card.
                */}
                <div className="flex flex-col lg:flex-row gap-2 lg:gap-4 text-tertiary text-[12px] uppercase tracking-[0.05em] font-medium font-sans">
                    {/* "View ->" moved here for mobile? */}
                    <span className="lg:hidden text-carbon mb-1">View Project →</span>

                    <div className="flex gap-2 lg:gap-4 flex-wrap">
                        <span className="hover:text-carbon transition-colors">{project.category}</span>
                        <span className="text-[#E5E5E5] hidden lg:inline">•</span>
                        <span className="hover:text-carbon transition-colors">{project.year}</span>
                        <span className="text-[#E5E5E5] hidden lg:inline">•</span>
                        <span className="hover:text-carbon transition-colors">{project.location}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
