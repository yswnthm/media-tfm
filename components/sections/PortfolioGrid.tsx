'use client';

import { motion } from 'framer-motion';

const projects = [
    {
        id: 1,
        title: 'Modern Minimalist Residence',
        category: 'RESIDENTIAL',
        image: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1500&auto=format&fit=crop',
        size: 'wide', // Row 1 Left: Wide
    },
    {
        id: 2,
        title: 'Urban Loft Transformation',
        category: 'RENOVATION',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1500&auto=format&fit=crop',
        size: 'tall', // Row 1 Right: Tall
    },
    {
        id: 3,
        title: 'Coastal Villa Retreat',
        category: 'RESIDENTIAL',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1500&auto=format&fit=crop',
        size: 'tall', // Row 2 Left: Tall
    },
    {
        id: 4,
        title: 'Contemporary Office Space',
        category: 'COMMERCIAL',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1500&auto=format&fit=crop',
        size: 'wide', // Row 2 Right: Wide
    },
];

export default function PortfolioGrid() {
    return (
        <section className="section-spacing bg-white">
            <div className="container" style={{ maxWidth: '1440px' }}>
                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 grid grid-cols-1 lg:grid-cols-12 gap-6"
                >
                    <div className="lg:col-span-4">
                        <h2
                            className="text-carbon font-display italic"
                            style={{
                                fontSize: 'var(--text-h2)',
                                lineHeight: '1.0',
                                fontWeight: 500,
                            }}
                        >
                            Selected Work
                        </h2>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-5">
                        <p className="text-[#444]" style={{ fontSize: 'var(--text-body)', maxWidth: '460px' }}>
                            A curated collection of interior spaces showcasing our approach to design and spatial storytelling.
                        </p>
                    </div>
                </motion.div>

                {/* Cinematic Grid - Manually Constructed for Asymmetry */}
                <div className="space-y-[var(--grid-gap-lg)]">
                    {/* ROW 1: Wide + Tall */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--grid-gap-lg)] items-start">
                        {/* Card 1 (Wide) */}
                        <PortfolioCard project={projects[0]} height="420px" />
                        {/* Card 2 (Tall) */}
                        <PortfolioCard project={projects[1]} height="600px" />
                    </div>

                    {/* ROW 2: Tall + Wide */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--grid-gap-lg)] items-start">
                        {/* Card 3 (Tall) */}
                        <PortfolioCard project={projects[2]} height="600px" />
                        {/* Card 4 (Wide) */}
                        <PortfolioCard project={projects[3]} height="420px" />
                    </div>
                </div>
            </div>
        </section>
    );
}

function PortfolioCard({ project, height }: { project: typeof projects[0], height: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="group cursor-pointer relative w-full"
            style={{ height }} // Dynamic height enforcement
        >
            <div className="relative w-full h-full overflow-hidden rounded-lg shadow-sm">
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Caption - Below image for editorial feel, or overlay? User asked for cinematic. Let's keep it clean below or inside. 
               User spec said "Caption bottom-left" in overlay previously, but updated request mentions "No storytelling" as issue.
               Let's go with external caption for clean gallery look or internal? User said "Card caption... Top... Bottom left".
               Let's stick to the overlay as per visual hierarchy request, but make it premium.
            */}
            <div className="mt-4 flex flex-col items-start px-1">
                <span className="text-[11px] uppercase tracking-[0.05em] text-[#666] mb-1">{project.category}</span>
                <h3 className="text-[18px] font-medium text-carbon group-hover:text-black transition-colors">{project.title}</h3>
            </div>
        </motion.div>
    )
}
