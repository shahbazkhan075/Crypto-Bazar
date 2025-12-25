import React, { useState, useEffect } from 'react';
import { useLocation, Link, useParams } from 'react-router-dom';
import { ArrowLeft, Search as SearchIcon } from 'lucide-react';
import CoinCard from '../components/CoinCard';
import { useDispatch, useSelector } from 'react-redux';
import { searchCoin } from '../features/coin/coinSlice';

const SearchPage = () => {
    const { searchQuery } = useParams()

    const { coins, isLoading, isSuccess, isError, message } = useSelector(state => state.coin)

    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(searchCoin(searchQuery))
    }, [searchQuery])



    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
            <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <Link to="/" className="flex items-center text-indigo-400 hover:text-indigo-300 mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back to Home
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2">Search Results</h1>
                    <p className="text-gray-400">
                        Showing results for <span className="text-white font-medium">{searchQuery}</span>
                    </p>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, index) => (
                            <div key={index} className="bg-gray-800/80 rounded-lg h-64 animate-pulse"></div>
                        ))}
                    </div>
                ) : isError ? (
                    <div className="bg-gray-800 rounded-lg p-8 text-center">
                        <SearchIcon className="mx-auto h-12 w-12 text-gray-600 mb-4" />
                        <h2 className="text-2xl font-semibold mb-2">{message}</h2>
                        <p className="text-gray-400 mb-6">
                            We encountered an error while searching for cryptocurrencies.
                        </p>
                        <Link
                            to="/"
                            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                        >
                            Return to Homepage
                        </Link>
                    </div>
                ) : coins.length === 0 ? (
                    <div className="bg-gray-800 rounded-lg p-8 text-center">
                        <SearchIcon className="mx-auto h-12 w-12 text-gray-600 mb-4" />
                        <h2 className="text-2xl font-semibold mb-2">No results found</h2>
                        <p className="text-gray-400 mb-6">
                            We couldn't find any cryptocurrencies matching your search.
                        </p>
                        <Link
                            to="/"
                            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                        >
                            Return to Homepage
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                        {coins.map((coin) => (
                            <CoinCard key={coin.id} coin={coin} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchPage;