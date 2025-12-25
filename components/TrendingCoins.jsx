import React, { useEffect } from 'react';
import { TrendingUp } from 'lucide-react';
import CoinCard from './CoinCard';
import { getTrendingCoins } from '../features/coin/coinSlice';
import { useDispatch, useSelector } from 'react-redux';



const TrendingCoins = () => {

    const { trendingCoins, isLoading, isError, isSuccess, message } = useSelector(state => state.coin)

    const dispatch = useDispatch()

    useEffect(() => {

        dispatch(getTrendingCoins())
    }, [])


    if (isLoading) {
        return (
            <div className="my-8">
                <div className="flex items-center gap-2 mb-6">
                    <TrendingUp className="text-indigo-500 h-6 w-6" />
                    <h2 className="text-white text-2xl font-semibold">Trending Coins</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, index) => (
                        <div key={index} className="bg-gray-800/80 rounded-lg h-64 animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }

    if (!trendingCoins || !trendingCoins.length) {
        return null;
    }

    return (
        <div className="my-8">
            <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="text-indigo-500 h-6 w-6" />
                <h2 className="text-white text-2xl font-semibold">Trending Coins</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trendingCoins.map((coin) => (
                    <CoinCard key={coin.id} coin={coin} />
                ))}
            </div>
        </div>
    );
};

export default TrendingCoins;