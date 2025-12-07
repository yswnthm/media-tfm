'use client';

import { ReactNode } from 'react';


interface MainLayoutProps {
    children: ReactNode;
    className?: string; // Allow custom classes if absolutely needed
}

export default function MainLayout({ children, className = '' }: MainLayoutProps) {
    return (
        <div className={`min-h-screen bg-cream text-primary flex flex-col items-center w-full overflow-x-hidden ${className}`}>
            {/* 
                GLOBAL LAYOUT CONTROLLER 
                - Enforces background color: var(--color-cream) via global CSS class .bg-cream (need to ensure this class exists or use style)
                - Enforces full width and column direction
             */}


            <main className="w-full flex flex-col gap-0">
                {children}
            </main>
        </div>
    );
}
