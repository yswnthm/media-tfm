'use client';

import { Marquee } from "../ui/marquee";
import { Card, CardContent } from "../ui/Card";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import Image from "next/image";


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

export default function Testimonials() {
    const { ref, isVisible } = useScrollReveal();

    return (
        <section className="bg-background py-24 lg:py-32 relative">
            <div className="container z-10 mx-auto">
                <div
                    ref={ref}
                    className={cn(
                        "flex flex-col items-center justify-center max-w-[640px] mx-auto will-smooth reveal-on-scroll mb-16 lg:mb-24",
                        isVisible && "reveal-visible"
                    )}
                >
                    <div className="flex justify-center mb-6">
                        <div className="border border-border-gray py-1.5 px-5 rounded-full text-xs font-medium tracking-wide uppercase text-secondary bg-white/40 backdrop-blur-sm">Testimonials</div>
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display italic font-medium tracking-tight mt-2 text-carbon text-center">
                        Voices of our<br className="hidden sm:block" /> community
                    </h2>
                    <p className="text-center mt-6 text-lg text-secondary max-w-lg leading-relaxed">
                        Architecture that speaks to the soul. Hear from those who live in our spaces.
                    </p>
                </div>

                <div className="flex h-[800px] w-full flex-row items-center justify-center overflow-hidden [perspective:300px] will-change-transform contain-paint">
                    <div
                        className="flex flex-row items-center gap-8 will-change-transform gpu-force"
                        style={{
                            transform:
                                'translateX(-10px) translateY(0px) translateZ(-10px) rotateX(10deg) rotateY(-5deg) rotateZ(5deg)',
                            transformStyle: 'preserve-3d',
                        }}
                    >
                        <Marquee vertical pauseOnHover className="[--duration:25s] [--gap:2rem] h-[800px]">
                            {firstColumn.map((item, index) => (
                                <TestimonialCard key={index} {...item} />
                            ))}
                        </Marquee>
                        <Marquee vertical reverse pauseOnHover className="[--duration:25s] [--gap:2rem] h-[800px] hidden md:flex">
                            {secondColumn.map((item, index) => (
                                <TestimonialCard key={index} {...item} />
                            ))}
                        </Marquee>
                        <Marquee vertical pauseOnHover className="[--duration:25s] [--gap:2rem] h-[800px] hidden lg:flex">
                            {thirdColumn.map((item, index) => (
                                <TestimonialCard key={index} {...item} />
                            ))}
                        </Marquee>
                    </div>

                    {/* Gradient overlays with smoother transitions */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-background to-transparent"></div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent"></div>
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background to-transparent"></div>
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent"></div>
                </div>
            </div>
        </section>
    );
};

function TestimonialCard({ text, image, name, role }: { text: string; image: string; name: string; role: string }) {
    return (
        <Card className="rounded-3xl border border-black/[0.03] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04)] max-w-xs w-full p-0 transition-transform duration-300 hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
            <CardContent className="p-8">
                <div className="text-[15px] leading-[1.8] text-secondary/90 font-light translate-z-0">{text}</div>
                <div className="flex items-center gap-4 mt-6 pt-6 border-t border-black/[0.03]">
                    <div className="relative h-11 w-11 rounded-full overflow-hidden shrink-0 ring-1 ring-black/5">
                        <Image
                            src={image}
                            alt={name}
                            fill
                            sizes="44px"
                            className="object-cover"
                            placeholder="blur"
                            blurDataURL={blurDataURL}
                        />
                    </div>
                    <div className="flex flex-col">
                        <div className="font-medium tracking-tight leading-none text-carbon text-[15px] mb-1.5">{name}</div>
                        <div className="leading-none opacity-50 tracking-wide text-[11px] uppercase font-medium text-tertiary">{role}</div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}