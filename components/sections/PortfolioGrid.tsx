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
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-24 lg:mb-36 relative items-end"
                >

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
                        <br />
                    </div>

                    <div className="lg:col-span-6 lg:col-start-5 pl-6 lg:pl-12 border-l lg:border-l-0 border-[#E5E5E5] pt-6 lg:pt-0">
                        <p
                            className={cn(
                                "text-secondary reveal-on-scroll delay-100",
                                headerVisible && "reveal-visible"
                            )}
                            style={{ fontSize: 'var(--text-body-lg)', maxWidth: '420px' }}
                        >
                            Quiet luxury for families who value detail.
                        </p>
                        <br />
                    </div>
                </div>

                {/* GRID - Equal 3-Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
                    {workItems.map((project) => (
                        <ProjectCard key={project.id} project={project} aspectRatio="4/5" />
                    ))}
                </div>


                {/* EPDIC SPACER - Ensuring the gap is respected */}
                <div className="h-50 lg:h-50 w-full" />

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
                        {/* Deepened Overlay for absolute readability */}
                        <div className="absolute inset-0 bg-black/60 lg:bg-black/45 lg:group-hover:bg-black/55 transition-colors duration-500 backdrop-blur-[2px] lg:backdrop-blur-none" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-8 lg:bottom-16 lg:left-16 lg:right-auto lg:p-0 text-white max-w-full lg:max-w-[600px] flex flex-col items-start z-10">
                        <span className="text-[12px] uppercase tracking-[0.12em] font-bold mb-4 block opacity-90 lg:text-[13px] drop-shadow-sm">
                            Featured Case Study
                        </span>

                        <h3 className="font-display italic text-white leading-[1.05] mb-6 break-words drop-shadow-md" style={{ fontSize: caseStudyPreview.titleSize }}>
                            {caseStudyPreview.title}
                        </h3>

                        <p className="text-white/95 text-[16px] lg:text-[18px] leading-relaxed mb-8 lg:max-w-[480px] drop-shadow-sm">
                            {caseStudyPreview.description}
                        </p>

                        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 w-full lg:w-auto">
                            <div className="flex gap-4 text-[11px] uppercase tracking-[0.12em] font-bold opacity-90 lg:border-l lg:border-white/30 lg:pl-4">
                                <span>{caseStudyPreview.location}</span>
                                <span>{caseStudyPreview.year}</span>
                            </div>

                            <button className="tfm-button lg:mt-0 backdrop-blur-md bg-white/10 border-white/20 !text-white hover:bg-white hover:text-black transition-all">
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
                "group cursor-pointer flex flex-col gap-6 reveal-on-scroll h-full",
                isVisible && "reveal-visible"
            )}
        >
            {/* CONTENT CONTAINER - Using CSS Grid for alignment */}
            <div className="flex flex-col flex-grow">
                {/* Title Row */}
                <div className="flex items-start justify-between border-b border-black/[0.08] pb-3 mb-3">
                    <h3
                        className="text-carbon font-display text-[22px] lg:text-[24px] leading-[1.2] font-normal tracking-tight group-hover:text-black transition-colors max-w-[80%]"
                    >
                        {project.title}
                    </h3>
                    <div className="flex items-center gap-1 text-[10px] font-bold tracking-[0.1em] uppercase text-carbon/40 group-hover:text-carbon transition-colors pt-1.5 shrink-0">
                        View <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </div>
                </div>

                {/* Metadata Row */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.1em] font-bold text-tertiary mb-5">
                    <span className="text-carbon/70">{project.category}</span>
                    <span className="text-black/10">•</span>
                    <span>{project.year}</span>
                    <span className="text-black/10">•</span>
                    <span>{project.location}</span>
                </div>
            </div>

            {/* IMAGE CONTAINER */}
            <div
                className="relative overflow-hidden rounded-lg w-full"
                style={{ aspectRatio: `var(--aspect-desktop, ${aspectRatio})` as any }}
            >
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    placeholder="blur"
                    blurDataURL={blurDataURL}
                    className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.2,0,0.2,1)] group-hover:scale-[1.05]"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </div>
        </div>
    );
}
