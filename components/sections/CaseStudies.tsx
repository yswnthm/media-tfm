'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';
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
    // Text Reveal
    const { ref: textRef, isVisible: textVisible } = useScrollReveal();
    // Image Reveal
    const { ref: imageRef, isVisible: imageVisible } = useScrollReveal(0.2); // Slower trigger

    return (
        <div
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
                        <div
                            ref={textRef}
                            className={cn(
                                "will-smooth flex flex-col items-start reveal-on-scroll gap-10",
                                textVisible && "reveal-visible"
                            )}
                        >
                            {/* Grouped Text Content for internal spacing */}
                            <div className="flex flex-col items-start w-full">
                                <br />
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
                                <br />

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
                                    className="text-secondary leading-[1.65]"
                                    style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '16px', // Rule: Body 16px
                                        marginTop: '16px'
                                    }}
                                >
                                    {study.description}
                                </p>
                            </div>

                            <button className="tfm-button">
                                View Full Project
                            </button>
                        </div>
                    </div>

                    {/* IMAGE COLUMN */}
                    <div className="lg:col-span-8 lg:order-2 order-1">
                        <div
                            ref={imageRef}
                            className={cn(
                                "relative w-full rounded-xl overflow-hidden will-smooth aspect-[3/4] lg:aspect-[4/3] reveal-on-scroll",
                                imageVisible && "reveal-visible"
                            )}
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
                        </div>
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
