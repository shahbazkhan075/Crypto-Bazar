import React from 'react';
import { Coins } from 'lucide-react';



const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center mb-8">
                <h1 className="mt-4 text-3xl font-extrabold text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
                    {title}
                </h1>
                <p className="mt-2 text-sm text-gray-400 text-center max-w-md">
                    {subtitle}
                </p>
            </div>

            <div className="w-full max-w-md">
                <div className="bg-gray-800/50 rounded-xl shadow-xl p-6 sm:p-8 backdrop-blur-sm border border-gray-700">
                    {children}
                </div>
            </div>

            <p className="mt-8 text-center text-sm text-gray-500">
                &copy; 2025 CryptoPortal. All rights reserved.
            </p>
        </div>
    );
};

export default AuthLayout;