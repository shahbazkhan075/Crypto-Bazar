import React, { useState } from 'react';
import { Search, ShoppingCart, Menu, X, Coins } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logOutUser } from '../features/auth/authSlice';

const Navbar = () => {

    const { cartItems } = useSelector(state => state.cart)
    const { user } = useSelector(state => state.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [isMenuOpen, setIsMenuOpen] = useState(false);


    let totalItems = cartItems.length

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleLogout = () => {
        dispatch(logOutUser())
        navigate("/login")
    }



    return (
        <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <Coins className="h-8 w-8 text-indigo-500" />
                            <span className="text-white font-semibold text-xl">CryptoPortal</span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:block">
                        <div className="flex items-center gap-6">

                            <div className="flex items-center space-x-4">

                                {
                                    !user ? (
                                        <>
                                            <Link to={"/login"} className='bg-emerald-600 py-1 px-2.5 rounded-md text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer'>Login</Link>
                                            <Link to={"/register"} className='bg-emerald-600 py-1 px-2.5 rounded-md text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer'>Register</Link>
                                        </>
                                    ) : (
                                        <>
                                            <Link to="/trending" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                                                Trending
                                            </Link>
                                            <Link to="/cart" className="relative text-gray-300 hover:text-white p-2 rounded-md">
                                                <ShoppingCart className="h-6 w-6" />
                                                {totalItems > 0 && (
                                                    <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                                        {totalItems}
                                                    </span>
                                                )}
                                            </Link>
                                            <button onClick={handleLogout} className='bg-red-600 py-1 px-2.5 rounded-md text-sm font-semibold text-white hover:bg-red-700 cursor-pointer'>Logout</button>
                                        </>
                                    )
                                }
                            </div>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center gap-4">
                        <Link to="/cart" className="relative text-gray-300 hover:text-white p-2 rounded-md">
                            <ShoppingCart className="h-6 w-6" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={toggleMenu}
                            className="text-gray-300 hover:text-white focus:outline-none"
                        >
                            {isMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-gray-800">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link
                            to="/"
                            className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Home
                        </Link>
                        <Link
                            to="/trending"
                            className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Trending
                        </Link>

                        <Link href="/login" className='block my-4 w-full bg-emerald-600 py-2 px-2.5 rounded-md text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer'>Login</Link>
                        <Link href="/register" className='block my-4 w-full bg-emerald-600 py-2 px-2.5 rounded-md text-sm font-semibold text-white hover:bg-emerald-700 cursor-pointer'>Register</Link>
                        <button onClick={handleLogout} className='block my-4 w-full bg-red-600 py-2 px-2.5 rounded-md text-sm font-semibold text-white hover:bg-red-700 cursor-pointer'>Logout</button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;