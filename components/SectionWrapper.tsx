import React from "react";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  backgroundColor?: "white" | "warm" | "orange" | "blue" | "yellow";
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  className = "",
  backgroundColor = "white",
}) => {
  const bgColors = {
    white: "bg-white",
    warm: "bg-[#FFF4E6]",
    orange: "bg-gradient-to-br from-orange-100 to-orange-50",
    blue: "bg-gradient-to-br from-blue-100 to-blue-50",
    yellow: "bg-gradient-to-br from-yellow-100 to-yellow-50",
  };

  return (
    <section className={`${bgColors[backgroundColor]} ${className}`}>
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">{children}</div>
    </section>
  );
};

export default SectionWrapper;
