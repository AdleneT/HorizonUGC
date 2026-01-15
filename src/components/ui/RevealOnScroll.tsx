import React from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import './RevealOnScroll.css';

interface RevealOnScrollProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
    children,
    delay = 0,
    className = ''
}) => {
    const { elementRef, isVisible } = useIntersectionObserver();

    return (
        <div
            ref={elementRef}
            className={`reveal-on-scroll ${isVisible ? 'is-visible' : ''} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};
