import React from 'react';
import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    icon,
    ...props
}) => {
    return (
        <button
            className={`btn btn--${variant} btn--${size} ${className}`}
            {...props}
        >
            {children}
            {icon && <span className="btn__icon">{icon}</span>}
        </button>
    );
};
