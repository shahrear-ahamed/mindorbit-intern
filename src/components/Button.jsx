import React from 'react';

const Button = ({ 
  children, 
  onClick, 
  variant = 'primary', // 'primary', 'outline', 'social'
  type = 'button',
  fullWidth = false,
  icon: Icon,
  disabled = false,
  className = '',
  ...props 
}) => {
  const baseClasses = "inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[12px] text-[15px] font-bold transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";
  const fullWidthClass = fullWidth ? "w-full" : "w-auto";
  
  const variants = {
    primary: "bg-[#5C42F1] text-white hover:bg-[#4a34d1] shadow-[0_4px_12px_rgba(92,66,241,0.25)] hover:shadow-[0_6px_16px_rgba(92,66,241,0.35)]",
    outline: "bg-white border border-[#E5E7EB] text-[#111827] hover:bg-gray-50",
    social: "bg-white border border-[#E5E7EB] hover:bg-gray-50 text-[#111827]"
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${fullWidthClass} ${className}`}
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {Icon && <span className="flex text-lg items-center justify-center"><Icon /></span>}
      {children}
    </button>
  );
};

export default Button;
