import React from 'react';

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  backgroundColor?: 'white' | 'beige' | 'gray';
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  className = '',
  backgroundColor = 'white',
}) => {
  const bgColors = {
    white: 'bg-white',
    beige: 'bg-[#F5F1E8]',
    gray: 'bg-zinc-50',
  };

  return (
    <section className={`${bgColors[backgroundColor]} ${className}`}>
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">{children}</div>
    </section>
  );
};

export default SectionWrapper;
