'use client';

import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxElementProps {
    children: ReactNode;
    speed?: number;
    rotation?: number;
    scale?: number;
    className?: string;
}

export function ParallaxElement({
    children,
    speed = 0.5,
    rotation = 0,
    scale = 1,
    className = '',
}: ParallaxElementProps) {
    const elementRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        if (!elementRef.current) return;

        gsap.to(elementRef.current, {
            y: () => window.innerHeight * speed,
            rotation: rotation,
            scale: scale,
            ease: 'none',
            scrollTrigger: {
                trigger: elementRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            },
        });
    }, [speed, rotation, scale]);

    return (
        <div ref={elementRef} className={className}>
            {children}
        </div>
    );
}
