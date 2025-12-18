import React from 'react';

function Button({ children, onClick, type = 'button', variant = 'primary', disabled = false }) {
  let colorClass = 'bg-[#1a5f3f] hover:bg-[#0f3d28] text-white';
  
  if (variant === 'secondary') {
    colorClass = 'bg-gray-600 hover:bg-gray-700 text-white';
  } else if (variant === 'danger') {
    colorClass = 'bg-red-600 hover:bg-red-700 text-white';
  } else if (variant === 'success') {
    colorClass = 'bg-green-600 hover:bg-green-700 text-white';
  }

  if (disabled) {
    colorClass = 'bg-gray-400 text-gray-200 cursor-not-allowed';
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-lg font-medium transition-colors ${colorClass}`}
    >
      {children}
    </button>
  );
}

export default Button;