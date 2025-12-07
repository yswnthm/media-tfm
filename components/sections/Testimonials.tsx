'use client';

import { Marquee } from "../ui/marquee";
import { Card, CardContent } from "../ui/Card";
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

const blurDataURL = "data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";
/* ... imports ... */
import Image from "next/image";

export default function Testimonials() {
    return (
        <section className="bg-background py-20 relative">
            <div className="container z-10 mx-auto">
                <motion.div
                    initial={false}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex flex-col items-center justify-center max-w-[540px] mx-auto will-smooth"
                    style={{ opacity: 0, transform: 'translateY(20px)' }}
                >
                    <div className="flex justify-center">
                        <div className="border border-border-gray py-1 px-4 rounded-lg text-sm text-secondary">Testimonials</div>
                    </div>

                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tighter mt-5 text-carbon text-center">
                        What our users say
                    </h2>
                    <p className="text-center mt-5 opacity-75 text-secondary">
                        See what our customers have to say about us.
                    </p>
                </motion.div>

                <div className="flex h-[800px] w-full flex-row items-center justify-center overflow-hidden [perspective:300px]">
                    <div
                        className="flex flex-row items-center gap-6"
                        style={{
                            transform:
                                'translateX(-10px) translateY(0px) translateZ(-10px) rotateX(10deg) rotateY(-5deg) rotateZ(5deg)',
                        }}
                    >
                        <Marquee vertical pauseOnHover className="[--duration:20s] [--gap:1.5rem] h-[800px]">
                            {firstColumn.map((item, index) => (
                                <TestimonialCard key={index} {...item} />
                            ))}
                        </Marquee>
                        <Marquee vertical reverse pauseOnHover className="[--duration:20s] [--gap:1.5rem] h-[800px] hidden md:flex">
                            {secondColumn.map((item, index) => (
                                <TestimonialCard key={index} {...item} />
                            ))}
                        </Marquee>
                        <Marquee vertical pauseOnHover className="[--duration:20s] [--gap:1.5rem] h-[800px] hidden lg:flex">
                            {thirdColumn.map((item, index) => (
                                <TestimonialCard key={index} {...item} />
                            ))}
                        </Marquee>
                    </div>

                    {/* Gradient overlays */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-background"></div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background"></div>
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background"></div>
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background"></div>
                </div>
            </div>
        </section>
    );
};

function TestimonialCard({ text, image, name, role }: { text: string; image: string; name: string; role: string }) {
    return (
        <Card className="rounded-3xl border border-gray-100 bg-white/50 shadow-lg shadow-black/5 max-w-xs w-full p-0">
            <CardContent className="p-10">
                <div className="text-[15px] leading-relaxed text-secondary">{text}</div>
                <div className="flex items-center gap-3 mt-5">
                    <div className="relative h-10 w-10 rounded-full overflow-hidden shrink-0">
                        <Image
                            src={image}
                            alt={name}
                            fill
                            sizes="40px"
                            className="object-cover"
                            placeholder="blur"
                            blurDataURL={blurDataURL}
                        />
                    </div>
                    <div className="flex flex-col">
                        <div className="font-medium tracking-tight leading-5 text-carbon text-[14px]">{name}</div>
                        <div className="leading-5 opacity-60 tracking-tight text-[12px] text-tertiary">{role}</div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}