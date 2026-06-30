import React from 'react';

interface LiquidGlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  href?: string;
  className?: string;
}

export const LiquidGlassButton: React.FC<LiquidGlassButtonProps> = ({
  variant = 'primary',
  children,
  href,
  className = '',
  onClick,
  type = 'button',
  ...props
}) => {
  const baseClass = `liquid-glass-btn liquid-glass-${variant} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={baseClass}>
        <span className="btn-shine"></span>
        <span className="btn-content">{children}</span>
      </a>
    );
  }

  return (
    <button type={type} className={baseClass} onClick={onClick} {...props}>
      <span className="btn-shine"></span>
      <span className="btn-content">{children}</span>
    </button>
  );
};
