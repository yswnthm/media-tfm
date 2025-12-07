'use client';

import { TestimonialsColumn } from "../ui/TestimonialsColumn";
import { motion } from "framer-motion";

const testimonials = [
    {
        text: "ThoughtFlow transformed our penthouse into a living gallery. The attention to light and materiality is simply unmatched in the industry.",
        image: "https://randomuser.me/api/portraits/women/1.jpg",
        name: "Elena Rossi",
        role: "Art Collector, Milan",
    },
    {
        text: "The motion-driven design approach let us visualize every shadow and transition before construction even began. Truly visionary.",
        image: "https://randomuser.me/api/portraits/men/2.jpg",
        name: "Marcus Chen",
        role: "Tech Entrepreneur",
    },
    {
        text: "Minimalism often feels cold, but TFM created a space that feels warm, organic, and deeply personal. It's architecture with a soul.",
        image: "https://randomuser.me/api/portraits/women/3.jpg",
        name: "Sarah Jenkins",
        role: "Creative Director",
    },
    {
        text: "From concept to final styling, the process was seamless. They understood our need for a sanctuary in the middle of the city.",
        image: "https://randomuser.me/api/portraits/men/4.jpg",
        name: "David Okafor",
        role: "Architect",
    },
    {
        text: "The detail in the craftsmanship is extraordinary. Every joinery, every texture feels intentional and curated to perfection.",
        image: "https://randomuser.me/api/portraits/women/5.jpg",
        name: "Isabella Moretti",
        role: "Gallery Owner",
    },
    {
        text: "Living in a ThoughtFlow home changes how you perceive space. The flow is intuitive, natural, and incredibly calming.",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
        name: "Priya Patel",
        role: "Wellness Coach",
    },
    {
        text: "A perfect blend of technology and aesthetics. The smart home integration is invisible but powerful. Absolutely stunning work.",
        image: "https://randomuser.me/api/portraits/men/7.jpg",
        name: "James Wilson",
        role: "Software Engineer",
    },
    {
        text: "They didn't just design a house; they curated a lifestyle. The way light moves through the space throughout the day is magical.",
        image: "https://randomuser.me/api/portraits/women/8.jpg",
        name: "Sofia Lopez",
        role: "Fashion Designer",
    },
    {
        text: "Professional, visionary, and exact. TFM delivered a project that exceeded our wildest expectations on time and budget.",
        image: "https://randomuser.me/api/portraits/men/9.jpg",
        name: "Arthur Pendelton",
        role: "Real Estate Developer",
    },
];


const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export default function Testimonials() {
    return (
        <section className="bg-[#FAFAF9] relative section-spacing overflow-hidden">
            <div className="container relative z-10 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="flex flex-col items-start justify-start max-w-[640px] mb-24" // Left aligned, extra margin
                >
                    <div className="flex justify-start mb-8">
                        <span className="border border-[#E5E5E5] bg-white py-2 px-5 rounded-full text-[12px] uppercase tracking-wider font-medium text-carbon">
                            Client Stories
                        </span>
                    </div>

                    <h2 className="text-carbon font-display italic text-left mb-6" style={{ fontSize: 'var(--text-h2)', lineHeight: '1.1' }}>
                        Voices of<br />Living Space
                    </h2>
                    <p className="text-left text-secondary leading-relaxed max-w-[420px] text-[18px]">
                        Hear from those who now call our spaces home.
                    </p>
                </motion.div>

                <div className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[800px] overflow-hidden">
                    <TestimonialsColumn testimonials={firstColumn} duration={25} />
                    <TestimonialsColumn testimonials={secondColumn} className="hidden md:block translate-y-[-200px]" duration={30} />
                    <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={28} />
                </div>
            </div>
        </section>
    );
};
