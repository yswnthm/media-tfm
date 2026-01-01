'use client';

import { useEffect, useState, useRef } from 'react';

// Simplified Custom Cursor for Performance
export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        // Use direct DOM manipulation for performance (avoids React render loop)
        const cursor = cursorRef.current;
        if (!cursor) return;

        let mouseX = -100;
        let mouseY = -100;
        let currentX = -100;
        let currentY = -100;

        const moveCursor = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Check hover state less frequently or via event delegation if possible
            // For now, we perform the check but avoid React state if value unchanged
            const target = e.target as HTMLElement;
            const style = window.getComputedStyle(target);
            const isClickable = target.closest('a, button, [role="button"], input, label') || style.cursor === 'pointer';
            setIsHovering(!!isClickable);
        };

        const animate = () => {
            // Smooth lerp
            currentX += (mouseX - currentX) * 0.15;
            currentY += (mouseY - currentY) * 0.15;

            if (cursor) {
                cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
            }
            requestAnimationFrame(animate);
        };

        const handleMouseDown = () => document.body.classList.add('cursor-clicked');
        const handleMouseUp = () => document.body.classList.remove('cursor-clicked');

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);
        const rafId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
            cancelAnimationFrame(rafId);
        };
    }, []);

    // NOTE: This component renders ONCE and never re-renders on mouse move (except for hover state changes)
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null;

    return (
        <div
            ref={cursorRef}
            className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference hidden md:block will-change-transform"
            style={{
                transform: 'translate3d(-100px, -100px, 0)',
                transition: 'width 0.3s, height 0.3s'
            }}
        >
            <div
                className={`relative flex items-center justify-center transition-all duration-300 ease-out ${isHovering ? 'scale-[1.5]' : 'scale-100'}`}
            >
                {/* Tiny House Cursor SVG */}
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="overflow-visible"
                    style={{
                        filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.15))'
                    }}
                >
                    <path
                        d="M3 9.5L12 2L21 9.5V21C21 21.5523 20.5523 22 20 22H15V14H9V22H4C3.44772 22 3 21.5523 3 21V9.5Z"
                        fill={isHovering ? "#D4AF37" : "white"} /* Fill gold on hover */
                        stroke={isHovering ? "white" : "#D4AF37"} /* Invert border on hover */
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                        className="transition-colors duration-200"
                    />
                </svg>
            </div>
        </div>
    );
}
