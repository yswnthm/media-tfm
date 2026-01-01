import React from 'react';
import { cn } from '@/lib/utils';

interface ScriptTextProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * A reusable component for the typography system that renders text in the script font.
 * It includes default vertical alignment and sizing adjustments for the Italianno font.
 */
export const ScriptText = ({ children, className }: ScriptTextProps) => {
    return (
        <span
            className={cn(
                "font-script lowercase text-[1.2em] relative top-[0.05em] inline-block px-1",
                className
            )}
        >
            {children}
        </span>
    );
};
