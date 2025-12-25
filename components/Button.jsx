import React from 'react';

const Button = ({
    children,
    type = 'button',
    fullWidth = false,
    className = '',
    onClick
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`px-5 py-3 font-medium rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-500 hover:to-purple-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] ${fullWidth ? 'w-full' : ''
                } ${className}`}
        >
            {children}
        </button>
    );
};

export default Button;