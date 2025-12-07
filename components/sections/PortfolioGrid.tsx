'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const workItems = [
    {
        id: 1,
        title: 'Modern Minimalist Residence',
        location: 'Pune, India',
        year: '2024',
        category: 'Residential',
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1500&auto=format&fit=crop',
        type: 'hero', // Tall hero
    },
    {
        id: 2,
        title: 'Urban Loft Transformation',
        location: 'Mumbai, India',
        year: '2023',
        category: 'Renovation',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1500&auto=format&fit=crop',
        type: 'standard', // Stacked
    },
    {
        id: 3,
        title: 'Coastal Villa Retreat',
        location: 'Alibaug, India',
        year: '2024',
        category: 'Residential',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1500&auto=format&fit=crop',
        type: 'standard', // Stacked
    },
];

const caseStudyPreview = {
    id: 4,
    title: 'The Light House',
    location: 'Bangalore, India',
    year: '2024',
    category: 'Architecture',
    description: 'A study in natural light and shadow, transforming a compact urban plot into a breathing sanctuary.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2600&auto=format&fit=crop',
};

export default function PortfolioGrid() {
    return (
        <section className="section-spacing">
            <div className="container relative" style={{ maxWidth: '1440px' }}>

                {/* 1. Tight Header Block with Anchor Line */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16 lg:mb-24 relative items-end">
                    {/* Anchor line vertical */}
                    <div className="absolute left-[calc(33.333%+12px)] top-0 bottom-0 w-[1px] bg-[#E5E5E5] hidden lg:block" />

                    <div className="lg:col-span-4 lg:pr-12">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-carbon font-display italic"
                            style={{
                                fontSize: 'var(--text-h2)',
                                lineHeight: '1.0',
                                fontWeight: 500,
                            }}
                        >
                            Selected<br />Work
                        </motion.h2>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-5 pl-0 lg:pl-12 border-l lg:border-l-0 border-[#E5E5E5] pt-6 lg:pt-0">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-secondary"
                            style={{ fontSize: 'var(--text-body-lg)', maxWidth: '420px' }}
                        >
                            A curated collection of interior spaces showcasing our approach to design, materiality, and spatial storytelling.
                        </motion.p>
                    </div>
                </div>

                {/* 2. Asymmetric Editorial Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 lg:mb-32">

                    {/* LEFT: Hero Card (Spans height) */}
                    <div className="lg:col-span-8">
                        <ProjectCard project={workItems[0]} height="840px" isHero={true} />
                    </div>

                    {/* RIGHT: Stacked Cards */}
                    <div className="lg:col-span-4 flex flex-col gap-12">
                        <ProjectCard project={workItems[1]} height="396px" />
                        <ProjectCard project={workItems[2]} height="396px" />
                    </div>
                </div>

                {/* 3. Full-Width Case Study Preview */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="w-full relative group cursor-pointer overflow-hidden rounded-lg"
                    style={{ height: '600px' }}
                >
                    <div className="absolute inset-0">
                        <Image
                            src={caseStudyPreview.image}
                            alt={caseStudyPreview.title}
                            fill
                            sizes="100vw"
                            className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
                    </div>

                    {/* Content Overlay - Bottom Left */}
                    <div className="absolute bottom-12 left-8 lg:bottom-16 lg:left-16 text-white max-w-[600px]">
                        <span className="text-[13px] uppercase tracking-[0.08em] font-medium mb-3 block opacity-90">
                            Featured Case Study
                        </span>
                        <h3 className="font-display italic text-[32px] md:text-[42px] lg:text-[56px] leading-[1.0] mb-4 break-words">
                            {caseStudyPreview.title}
                        </h3>
                        <p className="text-white/90 text-[15px] lg:text-[18px] leading-relaxed mb-6 lg:mb-8 max-w-[480px]">
                            {caseStudyPreview.description}
                        </p>
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                            <div className="flex gap-4 text-[13px] uppercase tracking-wider opacity-80 border-l border-white/40 pl-4">
                                <span>{caseStudyPreview.location}</span>
                                <span>{caseStudyPreview.year}</span>
                            </div>
                            <button className="bg-white text-black px-8 py-4 rounded text-[13px] font-medium tracking-wide uppercase hover:bg-[#F1F1F1] transition-colors shadow-sm">
                                Read Story
                            </button>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

function ProjectCard({ project, height, isHero = false }: { project: any, height: string, isHero?: boolean }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group cursor-pointer flex flex-col gap-4"
        >
            {/* Image Container */}
            <div
                className="relative overflow-hidden rounded-lg w-full"
                style={{ height, boxShadow: '0 12px 24px rgba(0,0,0,0.06)' }}
            >
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.04]"
                />

                {/* Optional Hover Overlay Reveal */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <span className="bg-white/90 hover:bg-white backdrop-blur-sm px-8 py-4 rounded-full text-carbon text-[13px] uppercase tracking-wider font-medium translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100 shadow-sm hover:shadow-md hover:scale-105 pointer-events-auto">
                        View Project
                    </span>
                </div>
            </div>

            {/* Editorial Metadata Below */}
            <div className="flex flex-col gap-2 mt-2">
                <div className="flex items-baseline justify-between border-b border-[#E5E5E5] pb-3 mb-1">
                    <h3
                        className="text-carbon font-medium group-hover:text-black transition-colors"
                        style={{ fontSize: isHero ? '24px' : '20px' }}
                    >
                        {project.title}
                    </h3>
                    <span
                        className="text-tertiary text-[12px] uppercase tracking-[0.05em] font-medium transform translate-x-[-4px] group-hover:translate-x-0 transition-transform duration-300"
                    >
                        View →
                    </span>
                </div>

                {/* Metadata Cluster */}
                <div className="flex gap-4 text-tertiary text-[12px] uppercase tracking-[0.04em] font-medium font-sans">
                    <span className="hover:text-carbon transition-colors">{project.category}</span>
                    <span className="text-[#E5E5E5]">•</span>
                    <span className="hover:text-carbon transition-colors">{project.year}</span>
                    <span className="text-[#E5E5E5]">•</span>
                    <span className="hover:text-carbon transition-colors">{project.location}</span>
                </div>
            </div>
        </motion.div>
    )
}
