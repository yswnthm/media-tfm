'use client';

import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils'; // Assuming cn exists or standard className string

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
    titleSize: 'clamp(32px, 8vw, 56px)',
};

export default function PortfolioGrid() {
    // Header Reveal
    const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
    // Featured Case Study Reveal
    const { ref: featureRef, isVisible: featureVisible } = useScrollReveal();

    return (
        <section className="section-spacing">
            <div className="container relative" style={{ maxWidth: '1440px' }}>

                {/* HEADER */}
                <div
                    ref={headerRef}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16 lg:mb-24 relative items-end"
                >
                    <div className="absolute left-[calc(33.333%+12px)] top-0 bottom-0 w-[1px] bg-[#E5E5E5] hidden lg:block" />

                    <div className="lg:col-span-4 lg:pr-12">
                        <h2
                            className={cn(
                                "text-carbon font-display italic reveal-on-scroll",
                                headerVisible && "reveal-visible"
                            )}
                            style={{
                                fontSize: 'var(--text-h2)',
                                lineHeight: '1.0',
                                fontWeight: 500
                            }}
                        >
                            Selected<br />Work
                        </h2>
                    </div>

                    <div className="lg:col-span-6 lg:col-start-5 pl-0 lg:pl-12 border-l lg:border-l-0 border-[#E5E5E5] pt-6 lg:pt-0">
                        <p
                            className={cn(
                                "text-secondary reveal-on-scroll delay-100",
                                headerVisible && "reveal-visible"
                            )}
                            style={{ fontSize: 'var(--text-body-lg)', maxWidth: '420px' }}
                        >
                            A curated collection of interior spaces showcasing our approach to design, materiality, and spatial storytelling.
                        </p>
                    </div>
                </div>

                {/* GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 lg:mb-32">
                    <div className="lg:col-span-8">
                        <ProjectCard project={workItems[0]} aspectRatio="6/5" />
                    </div>

                    <div className="lg:col-span-4 flex flex-col gap-12">
                        <ProjectCard project={workItems[1]} aspectRatio="6/5" />
                        <ProjectCard project={workItems[2]} aspectRatio="6/5" />
                    </div>
                </div>

                {/* FULL-WIDTH CASE STUDY PREVIEW */}
                <div
                    ref={featureRef}
                    className={cn(
                        "w-full relative group cursor-pointer overflow-hidden rounded-xl aspect-[3/4] lg:aspect-[21/9] reveal-on-scroll",
                        featureVisible && "reveal-visible"
                    )}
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
                        <div className="absolute inset-0 bg-black/60 lg:bg-black/20 lg:group-hover:bg-black/30 transition-colors duration-500 backdrop-blur-sm lg:backdrop-blur-none" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent lg:hidden" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-8 lg:bottom-16 lg:left-16 lg:right-auto lg:p-0 text-white max-w-full lg:max-w-[600px] flex flex-col items-start">
                        <span className="text-[12px] uppercase tracking-[0.08em] font-medium mb-4 block opacity-90 lg:text-[13px]">
                            Featured Case Study
                        </span>

                        <h3 className="font-display italic text-white leading-[1.05] mb-6 break-words" style={{ fontSize: caseStudyPreview.titleSize }}>
                            {caseStudyPreview.title}
                        </h3>

                        <p className="text-white/90 text-[16px] lg:text-[18px] leading-relaxed mb-8 lg:max-w-[480px]">
                            {caseStudyPreview.description}
                        </p>

                        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 w-full lg:w-auto">
                            <div className="flex gap-4 text-[12px] uppercase tracking-[0.05em] opacity-80 lg:border-l lg:border-white/40 lg:pl-4">
                                <span>{caseStudyPreview.location}</span>
                                <span>{caseStudyPreview.year}</span>
                            </div>

                            <button className="tfm-button tfm-button-light lg:mt-0">
                                Read Story
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ... (previous code remains effectively the same, just targeting specific blocks)

/* MODIFIED ProjectCard COMPONENT TO MATCH REFERENCE */
/* MODIFIED ProjectCard COMPONENT TO MATCH REFERENCE */
function ProjectCard({ project, aspectRatio }: { project: any, aspectRatio: string }) {
    const { ref, isVisible } = useScrollReveal(0.1);

    return (
        <div
            ref={ref}
            className={cn(
                "group cursor-pointer flex flex-col gap-8 reveal-on-scroll",
                isVisible && "reveal-visible"
            )}
        >
            {/* IMAGE */}
            <div
                className="relative overflow-hidden rounded-md w-full aspect-[3/4] lg:aspect-auto"
                style={{ aspectRatio: `var(--aspect-desktop, ${aspectRatio})` as any }}
            >
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    placeholder="blur"
                    blurDataURL={blurDataURL}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.04]"
                />

                {/* HOVER BUTTON */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none lg:pointer-events-auto">
                    <span className="tfm-button tfm-button-light translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                        View Project
                    </span>
                </div>
            </div>

            {/* CONTENT */}
            <div className="flex flex-col">
                {/* Title Row with Bottom Border */}
                <div className="flex items-end justify-between border-b border-black/[0.08] pb-4 mb-4">
                    <h3
                        className="text-carbon font-display text-[26px] lg:text-[28px] leading-tight font-normal tracking-tight group-hover:text-black transition-colors"
                    >
                        {project.title}
                    </h3>

                    {/* View Arrow - Aligned to baseline/bottom */}
                    <div className="hidden lg:flex items-center gap-1 text-[11px] font-medium tracking-[0.08em] uppercase text-carbon/60 group-hover:text-carbon transition-colors pb-1">
                        View
                        <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </div>
                </div>

                {/* Metadata Row */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.08em] font-medium text-tertiary">
                    <span className="text-carbon/80">{project.category}</span>
                    <span className="text-black/10">•</span>
                    <span>{project.year}</span>
                    <span className="text-black/10 hidden sm:inline">•</span>
                    <span className="hidden sm:inline">{project.location}</span>
                </div>
            </div>
        </div>
    );
}
