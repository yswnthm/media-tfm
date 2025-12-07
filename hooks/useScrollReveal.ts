import { useEffect, useRef, useState } from 'react';

export function useScrollReveal(threshold = 0.1, rootMargin = '0px') {
    // We strictly type as HTMLDivElement, but it can be cast if needed for other elements
    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element); // Trigger once
                }
            },
            {
                threshold,
                rootMargin,
            }
        );

        observer.observe(element);

        return () => {
            if (element) observer.unobserve(element);
        };
    }, [threshold, rootMargin]);

    return { ref, isVisible };
}
