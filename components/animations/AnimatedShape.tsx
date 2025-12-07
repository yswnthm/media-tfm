'use client';

import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

interface AnimatedShapeProps {
    className?: string;
}

export function AnimatedShape({ className = '' }: AnimatedShapeProps) {
    const shapeRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useGSAP(() => {
        if (!shapeRef.current) return;

        // Continuous rotation animation
        gsap.to(shapeRef.current, {
            rotation: 360,
            duration: 20,
            repeat: -1,
            ease: 'none',
        });

        // Floating animation
        gsap.to(shapeRef.current, {
            y: -20,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut',
        });
    }, []);

    useGSAP(() => {
        if (!shapeRef.current) return;

        gsap.to(shapeRef.current, {
            scale: isHovered ? 1.1 : 1,
            duration: 0.3,
            ease: 'power2.out',
        });
    }, [isHovered]);

    return (
        <div
            ref={shapeRef}
            className={`relative ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Outer glow */}
            <div className="absolute inset-0 blur-3xl bg-gradient-to-br from-brand-blue/30 via-purple-500/20 to-pink-500/20 rounded-full" />

            {/* Main shape */}
            <div className="relative w-full h-full">
                <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full drop-shadow-2xl"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <defs>
                        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#007AFF" stopOpacity="0.8" />
                            <stop offset="50%" stopColor="#A855F7" stopOpacity="0.6" />
                            <stop offset="100%" stopColor="#EC4899" stopOpacity="0.8" />
                        </linearGradient>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Animated blob shape */}
                    <path
                        d="M 100, 100
                           m -75, 0
                           a 75,75 0 1,0 150,0
                           a 75,75 0 1,0 -150,0
                           q 30,-30 60,0
                           t 60,0
                           q -30,30 -60,0
                           t -60,0"
                        fill="url(#gradient1)"
                        filter="url(#glow)"
                        className="animate-morph"
                    />

                    {/* Inner ring */}
                    <circle
                        cx="100"
                        cy="100"
                        r="40"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        opacity="0.3"
                        className="animate-pulse"
                    />

                    {/* Center dot */}
                    <circle
                        cx="100"
                        cy="100"
                        r="8"
                        fill="white"
                        opacity="0.8"
                    />
                </svg>
            </div>
        </div>
    );
}
