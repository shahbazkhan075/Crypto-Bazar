import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    ArrowLeft,
    TrendingUp,
    TrendingDown,
    Globe,
    Twitter,
    MessagesSquare,
    FileText,
    ShoppingCart,
    Check
} from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCoin } from '../features/coin/coinSlice';
import { add, remove } from '../features/cart/cartSlice';


const CoinDetailsPage = () => {

    const { isLoading, isError, isSuccess, coin, message } = useSelector(state => state.coin)


    const { id } = useParams();
    const dispatch = useDispatch()

    const handleAddToCart = (coin) => {
        dispatch(add(coin))
    }



    useEffect(() => {
        dispatch(fetchCoin(id))
    }, [id]);





    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white animate-pulse">
                <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                    <div className="h-8 w-24 bg-gray-700 rounded mb-8"></div>
                    <div className="h-12 w-3/4 bg-gray-700 rounded mb-6"></div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="h-40 bg-gray-800 rounded-lg"></div>
                        <div className="h-40 bg-gray-800 rounded-lg"></div>
                        <div className="h-40 bg-gray-800 rounded-lg"></div>
                    </div>
                    <div className="h-64 bg-gray-800 rounded-lg mb-8"></div>
                </div>
            </div>
        );
    }

    if (isError || !coin) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
                <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                    <Link to="/" className="flex items-center text-indigo-400 hover:text-indigo-300 mb-8 transition-colors">
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        Back to Home
                    </Link>
                    <div className="bg-gray-800 rounded-lg p-8 text-center">
                        <h2 className="text-2xl font-semibold mb-4">
                            {isError || 'Coin details not found'}
                        </h2>
                        <p className="text-gray-400 mb-6">
                            We couldn't load the details for this cryptocurrency.
                        </p>
                        <Link
                            to="/"
                            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                        >
                            Return to Homepage
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const isPriceUp = coin.price_change_percentage_24h >= 0;


    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
            <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <Link to="/" className="flex items-center text-indigo-400 hover:text-indigo-300 mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back to Home
                </Link>

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <img
                            src={coin?.image?.large}
                            alt={coin.name}
                            className="w-16 h-16 rounded-full"
                        />
                        <div>
                            <h1 className="text-3xl font-bold">
                                {coin.name} <span className="text-gray-400 text-xl uppercase">{coin.symbol}</span>
                            </h1>
                            <p className="text-gray-400">Rank #{coin.market_cap_rank}</p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold">{coin?.current_price}</span>
                            <div className={`flex items-center ${isPriceUp ? 'text-green-500' : 'text-red-500'}`}>
                                {isPriceUp ? (
                                    <TrendingUp className="h-4 w-4 mr-1" />
                                ) : (
                                    <TrendingDown className="h-4 w-4 mr-1" />
                                )}
                                <span className="font-medium">
                                    {coin.price_change_percentage_24h?.toFixed(2)}%
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={() => handleAddToCart(coin)}
                            className={'flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors bg-green-600 hover:bg-green-700 text-white'}
                        >

                            <ShoppingCart className="h-5 w-5" />
                            Add to Cart

                        </button>
                    </div>
                </div>

                {/* Market Stats */}
                <div className="grid grid-cols-1 md:grid-cols-1 gap-6 mb-8">
                    <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
                        <h3 className="text-gray-400 text-sm mb-2">Current Price : </h3>
                        <p className="text-3xl font-medium">₹{coin.market_data?.current_price.inr}</p>
                    </div>
                </div>

                {/* Price Changes */}
                <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg p-6 mb-8">
                    <h2 className="text-xl font-semibold mb-4">Price Change</h2>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {['1h', '24h', '7d', '30d', '1y'].map((period) => {
                            let periodKey = `price_change_percentage_${period}_in_currency`;
                            let changeValue = coin.market_data ? coin.market_data[periodKey]?.usd : 0;
                            const isUp = changeValue >= 0;

                            return (
                                <div key={period} className="bg-gray-700/50 rounded-lg p-4">
                                    <p className="text-gray-400 text-sm mb-1">{period}</p>
                                    <div className={`flex items-center ${isUp ? 'text-green-500' : 'text-red-500'}`}>
                                        {isUp ? (
                                            <TrendingUp className="h-3 w-3 mr-1" />
                                        ) : (
                                            <TrendingDown className="h-3 w-3 mr-1" />
                                        )}
                                        <p className="font-medium">
                                            {changeValue ? changeValue.toFixed(2) : 0}%
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Description */}
                <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg p-6 mb-8">
                    <h2 className="text-xl font-semibold mb-4">About {coin.name}</h2>
                    <div
                        className="prose prose-invert max-w-none prose-a:text-indigo-400"

                    >{coin.description?.en}</div>
                </div>

                {/* Links */}
                <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">Resources</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {coin?.links?.homepage[0] && (
                            <a
                                href={coin.links.homepage[0]}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 p-3 rounded-lg transition-colors"
                            >
                                <Globe className="h-5 w-5 text-indigo-400" />
                                <span>Website</span>
                            </a>
                        )}

                        {coin?.links?.twitter_screen_name && (
                            <a
                                href={`https://twitter.com/${coin?.links?.twitter_screen_name}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 p-3 rounded-lg transition-colors"
                            >
                                <Twitter className="h-5 w-5 text-indigo-400" />
                                <span>Twitter</span>
                            </a>
                        )}

                        {coin?.links?.subreddit_url && (
                            <a
                                href={coin?.links?.subreddit_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 p-3 rounded-lg transition-colors"
                            >
                                <MessagesSquare className="h-5 w-5 text-indigo-400" />
                                <span>Reddit</span>
                            </a>
                        )}

                        {coin?.links?.blockchain_site[0] && (
                            <a
                                href={coin?.links.blockchain_site[0]}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 p-3 rounded-lg transition-colors"
                            >
                                <FileText className="h-5 w-5 text-indigo-400" />
                                <span>Explorer</span>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoinDetailsPage;