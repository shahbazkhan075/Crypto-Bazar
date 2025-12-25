import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';



const FormInput = ({
    id,
    label,
    type,
    placeholder,
    required = true,
    autoComplete,
    icon,
    handleChange
}) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPasswordType = type === 'password';

    const toggleShowPassword = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="mb-4">
            <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">
                {label}
                {required && <span className="text-pink-500 ml-1">*</span>}
            </label>
            <div className="relative">
                {icon && (
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        {icon}
                    </div>
                )}
                <input
                    id={id}
                    name={id}
                    onChange={handleChange}
                    type={isPasswordType ? (showPassword ? 'text' : 'password') : type}
                    autoComplete={autoComplete}
                    required={required}
                    className={`block w-full px-4 py-3 ${icon ? 'pl-10' : 'pl-4'
                        } bg-gray-900/60 border border-gray-700 rounded-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition duration-200`}
                    placeholder={placeholder}
                />
                {isPasswordType && (
                    <button
                        type="button"
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300 transition"
                        onClick={toggleShowPassword}
                    >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                )}
            </div>
        </div>
    );
};

export default FormInput;