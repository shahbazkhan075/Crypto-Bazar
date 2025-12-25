import React, { useState, useEffect } from 'react';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import CoinCard from '../components/CoinCard';
import { useDispatch, useSelector } from 'react-redux';
import { getTrendingCoins } from '../features/coin/coinSlice';


const TrendingCoinsPage = () => {

    const { trendingCoins, isLoading, isError, isSuccess, message } = useSelector(state => state.coin)

    const dispatch = useDispatch()

    useEffect(() => {

        dispatch(getTrendingCoins())
    }, [])


    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
            <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <Link to="/" className="flex items-center text-indigo-400 hover:text-indigo-300 mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back to Home
                </Link>

                <div className="flex items-center gap-3 mb-8">
                    <TrendingUp className="text-indigo-500 h-8 w-8" />
                    <h1 className="text-3xl font-bold">Trending Cryptocurrencies</h1>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(12)].map((_, index) => (
                            <div key={index} className="bg-gray-800/80 rounded-lg h-64 animate-pulse"></div>
                        ))}
                    </div>
                ) : isError ? (
                    <div className="bg-gray-800 rounded-lg p-8 text-center">
                        <h2 className="text-2xl font-semibold mb-2">{error}</h2>
                        <p className="text-gray-400 mb-6">
                            We encountered an error while loading trending cryptocurrencies.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                ) : trendingCoins.length === 0 ? (
                    <div className="bg-gray-800 rounded-lg p-8 text-center">
                        <h2 className="text-2xl font-semibold mb-2">No trending coins available</h2>
                        <p className="text-gray-400 mb-6">
                            We couldn't find any trending cryptocurrencies at the moment.
                        </p>
                        <Link
                            to="/"
                            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                        >
                            Return to Homepage
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {trendingCoins.map((coin) => (
                            <CoinCard key={coin.id} coin={coin} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default TrendingCoinsPage