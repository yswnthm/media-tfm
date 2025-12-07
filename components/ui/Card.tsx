import { HTMLAttributes, forwardRef } from 'react';
import { cn } from './Button';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
    ({ className, variant = 'default', ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    'relative overflow-hidden rounded-2xl transition-all duration-500',
                    {
                        'bg-white shadow-xl shadow-gray-200/50 border border-gray-100':
                            variant === 'default',
                        'bg-white/80 backdrop-blur-md border border-white/20 shadow-lg':
                            variant === 'glass',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Card.displayName = 'Card';

export { Card };
