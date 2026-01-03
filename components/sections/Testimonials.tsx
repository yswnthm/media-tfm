'use client';

import { Marquee } from "../ui/marquee";
import { Card, CardContent } from "../ui/Card";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ScriptText } from "../ui/ScriptText";

const testimonials = [
    {
        text: "Every corner feels like it was made exactly for us.",
        image: "https://randomuser.me/api/portraits/women/1.jpg",
        name: "Elena Rossi",
        role: "Art Collector, Milan",
    },
    {
        text: "Seeing the house in 3D before it was built was a game-changer.",
        image: "https://randomuser.me/api/portraits/men/2.jpg",
        name: "Marcus Chen",
        role: "Tech Entrepreneur",
    },
    {
        text: "A home that feels peaceful the moment we walk in.",
        image: "https://randomuser.me/api/portraits/women/3.jpg",
        name: "Sarah Jenkins",
        role: "Creative Director",
    },
    {
        text: "They understood our need for a sanctuary in the city.",
        image: "https://randomuser.me/api/portraits/men/4.jpg",
        name: "David Okafor",
        role: "Architect",
    },
    {
        text: "The materials are even better than we hoped.",
        image: "https://randomuser.me/api/portraits/women/5.jpg",
        name: "Isabella Moretti",
        role: "Gallery Owner",
    },
    {
        text: "The flow of the house is so natural and incredibly calming.",
        image: "https://randomuser.me/api/portraits/women/6.jpg",
        name: "Priya Patel",
        role: "Wellness Coach",
    },
    {
        text: "Smart features that make life effortless.",
        image: "https://randomuser.me/api/portraits/men/7.jpg",
        name: "James Wilson",
        role: "Software Engineer",
    },
    {
        text: "The light in this place is truly magical.",
        image: "https://randomuser.me/api/portraits/women/8.jpg",
        name: "Sofia Lopez",
        role: "Fashion Designer",
    },
    {
        text: "Exactly what they promised. The result is stunning.",
        image: "https://randomuser.me/api/portraits/men/9.jpg",
        name: "Arthur Pendelton",
        role: "Real Estate Developer",
    },
];

const firstRow = testimonials.slice(0, 5);
const secondRow = testimonials.slice(5, 9);

const blurDataURL = "data:image/gif;base64,R0lGODlhAQABAIAAAMLCwgAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==";

export default function Testimonials() {
    return (
        <section className="bg-background py-24 lg:py-32 overflow-hidden relative">
            <div className="container mx-auto px-4 mb-16 lg:mb-24">
                <div className="flex flex-col items-center justify-center max-w-[640px] mx-auto text-center">
                    <div className="flex justify-center mb-6">
                        <div className="border border-border-gray py-1.5 px-5 rounded-full text-xs font-medium tracking-wide uppercase text-secondary bg-white/40 backdrop-blur-sm">Testimonials</div>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display italic font-medium tracking-tight mt-2 text-carbon">
                        What it's like to<br className="hidden sm:block" /> <ScriptText>live</ScriptText> here.
                    </h2>
                </div>
            </div>

            <div className="relative flex flex-col gap-8">
                <Marquee pauseOnHover className="[--duration:40s] [--gap:2rem]">
                    {firstRow.map((item, index) => (
                        <TestimonialCard key={index} {...item} />
                    ))}
                </Marquee>
                <Marquee reverse pauseOnHover className="[--duration:40s] [--gap:2rem]">
                    {secondRow.map((item, index) => (
                        <TestimonialCard key={index} {...item} />
                    ))}
                </Marquee>

                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background to-transparent z-10"></div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-background to-transparent z-10"></div>
            </div>
        </section>
    );
};

function TestimonialCard({ text, image, name, role }: { text: string; image: string; name: string; role: string }) {
    return (
        <Card className="rounded-2xl border border-black/[0.04] bg-white hover:bg-white/80 transition-colors duration-300 w-[350px] md:w-[450px] shrink-0 p-8 mx-4">
            <div className="flex flex-col h-full justify-between">
                <p className="text-lg md:text-xl font-display italic text-carbon leading-relaxed mb-6">"{text}"</p>

                <div className="flex items-center gap-4">
                    <div className="relative h-10 w-10 rounded-full overflow-hidden shrink-0 ring-1 ring-black/5">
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
                    <div>
                        <div className="font-medium text-sm text-carbon">{name}</div>
                        <div className="text-xs text-tertiary uppercase tracking-wider">{role}</div>
                    </div>
                </div>
            </div>
        </Card>
    );
}