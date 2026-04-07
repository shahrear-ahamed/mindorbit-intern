import React, { useState } from 'react';
import { IoEyeOutline, IoEyeOffOutline } from 'react-icons/io5';

const Input = ({ label, type = 'text', placeholder, id, name, value, onChange, required, rightLink, error, ...props }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="flex flex-col w-full">
      <div className="flex justify-between items-center mb-1.5">
        {label && <label htmlFor={id} className="text-[13px] font-bold text-text-main">{label}</label>}
        {rightLink && <a href={rightLink.href} className="text-[13px] font-semibold text-primary hover:underline">{rightLink.text}</a>}
      </div>
      <div className="relative flex items-center">
        <input
          className={`w-full h-[48px] px-4 rounded-md border border-solid text-[14px] font-medium transition-all duration-200 bg-white placeholder-[#9CA3AF] text-text-main focus:outline-none focus:ring-[3px] ${isPassword ? 'pr-11' : ''} ${
            error 
              ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' 
              : 'border-border-main focus:border-primary hover:border-[#D1D5DB] focus:ring-primary/15'
          }`}
          id={id}
          type={inputType}
          placeholder={placeholder}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            className="absolute right-0 top-0 bottom-0 px-3.5 text-[#9CA3AF] hover:text-[#4B5563] flex items-center justify-center transition-colors bg-transparent border-none cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex="-1"
          >
            {showPassword ? <IoEyeOffOutline size={18} /> : <IoEyeOutline size={18} />}
          </button>
        )}
      </div>
      {error && <span className="text-[12px] font-medium text-red-500 mt-1.5">{error.message}</span>}
    </div>
  );
};

export default Input;