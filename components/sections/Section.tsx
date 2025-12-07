import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '../ui/Button';

interface SectionProps extends HTMLAttributes<HTMLElement> {
    fullWidth?: boolean;
}

const Section = forwardRef<HTMLElement, SectionProps>(
    ({ className, children, fullWidth = false, ...props }, ref) => {
        return (
            <section
                ref={ref}
                className={cn('relative py-20 md:py-32 overflow-hidden', className)}
                {...props}
            >
                <div
                    className={cn(
                        'mx-auto px-6 md:px-12',
                        fullWidth ? 'w-full max-w-none' : 'max-w-7xl'
                    )}
                >
                    {children}
                </div>
            </section>
        );
    }
);
Section.displayName = 'Section';

export { Section };
