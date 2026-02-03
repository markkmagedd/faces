import React from 'react';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}) => {
  const baseStyles =
    'inline-flex items-center justify-center px-8 py-4 text-sm font-medium transition-all duration-300 rounded-none';

  const variants = {
    primary: 'bg-black text-white hover:bg-zinc-800',
    secondary: 'bg-blue-600 text-white hover:bg-blue-700',
    outline: 'border-2 border-black text-black hover:bg-black hover:text-white',
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses}>
      {children}
    </button>
  );
};

export default Button;
