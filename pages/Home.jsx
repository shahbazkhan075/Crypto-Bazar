import React, { useState, useEffect } from 'react';
import { Coins, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import TrendingCoins from '../components/TrendingCoins';
import MarketOverview from '../components/MarketOverview';
import { useDispatch } from 'react-redux';
import { searchCoin } from '../features/coin/coinSlice';

const Home = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const dispatch = useDispatch()


    const handleSearch = (e) => {
        e.preventDefault();
        dispatch(searchCoin(searchQuery))
        navigate(`/search/${searchQuery}`)
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
            <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                {/* Hero Section */}
                <div className="flex flex-col items-center justify-center py-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                        Discover the World of Cryptocurrency
                    </h1>
                    <p className="text-gray-400 text-lg mb-8 max-w-2xl">
                        Explore real-time cryptocurrency data, track trending coins, and build your crypto portfolio.
                    </p>
                    <form onSubmit={handleSearch} className="relative w-full max-w-md">
                        <input
                            type="text"
                            placeholder="Search for coins like Bitcoin, Ethereum, etc."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-gray-800 text-white rounded-full pl-12 pr-4 py-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-gray-700 transition-all shadow-lg"
                        />
                        <Search className="absolute left-4 top-4 h-6 w-6 text-gray-400" />
                        <button
                            type="submit"
                            className="absolute right-3 top-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-4 py-1 text-sm font-medium transition-colors duration-200"
                        >
                            Search
                        </button>
                    </form>
                </div>

                {/* Market Overview */}
                <MarketOverview />

                {/* Trending Coins Section */}
                <TrendingCoins />

                {/* Features Section */}
                <div className="mt-16 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-center">Everything You Need in One Place</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gray-800/60 backdrop-blur-sm rounded-lg p-6 border border-gray-700 hover:border-indigo-500/50 transition-all">
                            <div className="h-12 w-12 rounded-full bg-indigo-500/20 flex items-center justify-center mb-4">
                                <Search className="h-6 w-6 text-indigo-500" />
                            </div>
                            <h3 className="text-xl font-medium mb-2">Search Cryptocurrencies</h3>
                            <p className="text-gray-400">
                                Find detailed information about any cryptocurrency with our powerful search functionality.
                            </p>
                        </div>
                        <div className="bg-gray-800/60 backdrop-blur-sm rounded-lg p-6 border border-gray-700 hover:border-indigo-500/50 transition-all">
                            <div className="h-12 w-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-4">
                                <Coins className="h-6 w-6 text-purple-500" />
                            </div>
                            <h3 className="text-xl font-medium mb-2">Track Trends</h3>
                            <p className="text-gray-400">
                                Stay updated with the latest market trends and discover new investment opportunities.
                            </p>
                        </div>
                        <div className="bg-gray-800/60 backdrop-blur-sm rounded-lg p-6 border border-gray-700 hover:border-indigo-500/50 transition-all">
                            <div className="h-12 w-12 rounded-full bg-pink-500/20 flex items-center justify-center mb-4">
                                <svg className="h-6 w-6 text-pink-500" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 6V4c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v2h-4v16h16V6h-4zm-6-2h4v2h-4V4zm10 16H4V8h16v12z" fill="currentColor" />
                                    <path d="M9 14.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="currentColor" />
                                    <path d="M15 14.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="currentColor" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-medium mb-2">Build Your Portfolio</h3>
                            <p className="text-gray-400">
                                Add coins to your cart and create a personalized portfolio to track your investments.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;