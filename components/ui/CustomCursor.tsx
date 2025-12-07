'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const [isVisible, setIsVisible] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
            setIsVisible(true);

            // Check if hovering over clickable element
            const target = e.target as HTMLElement;
            const isClickable = target.closest('a, button, [role="button"], input, label');
            setIsHovering(!!isClickable);
        };

        const handleMouseDown = () => document.body.classList.add('cursor-clicked');
        const handleMouseUp = () => document.body.classList.remove('cursor-clicked');

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [cursorX, cursorY]);

    if (!isVisible) return null;

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden mix-blend-difference hidden md:block">
            <motion.div
                className="absolute"
                style={{
                    translateX: cursorXSpring,
                    translateY: cursorYSpring,
                    transform: 'translate(-10px, -10px)',
                    pointerEvents: 'none',
                    transformOrigin: 'center center',
                }}
                animate={{
                    scale: isHovering ? 1.5 : 1,
                    // rotate: isHovering ? 45 : 0, // Optional little tilt
                }}
                transition={{ duration: 0.2 }}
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
            </motion.div>
        </div>
    );
}
