// import React from 'react';
// import { Link } from 'react-router-dom';
// import { TrendingUp, TrendingDown, Plus } from 'lucide-react';
// import { useDispatch } from 'react-redux';
// import { add } from '../features/cart/cartSlice';



// const CoinCard = ({ coin }) => {

//     const isPriceUp = coin?.item.data.price_change_percentage_24h.inr >= 0;

//     return (
//         <Link
//             to={`/coins/${coin.item.id}`}
//             className="bg-gray-800/80 backdrop-blur-sm rounded-lg overflow-hidden shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 border border-gray-700 hover:border-indigo-500/50 group"
//         >
//             <div className="p-5">
//                 <div className="flex items-center justify-between mb-4">
//                     <div className="flex items-center gap-3">
//                         <img
//                             src={coin.item.large || coin.image}
//                             alt={coin.item.name}
//                             className="w-10 h-10 rounded-full object-contain"
//                         />
//                         <div>
//                             <h3 className="font-medium text-white text-lg">
//                                 {coin.item.name} <span className="text-gray-400 text-sm uppercase">{coin.item.symbol}</span>
//                             </h3>
//                             <p className="text-gray-400 text-xs">Rank #{coin.item.market_cap_rank}</p>
//                         </div>
//                     </div>
//                     <button

//                         className="p-2 rounded-full bg-gray-700 hover:bg-indigo-600 text-gray-300 hover:text-white transition-colors duration-200"
//                         aria-label="Add to cart"
//                     >
//                         <Plus className="h-4 w-4" />
//                     </button>
//                 </div>

//                 {
//                     coin.item.data.price ? (
//                         <div className="mt-4">
//                             <div className="flex justify-between mb-2">
//                                 <span className="text-gray-400 text-sm">Price</span>
//                                 <span className="text-white font-medium">{coin.item.data.price}</span>
//                             </div>

//                             <div className="flex justify-between mb-2">
//                                 <span className="text-gray-400 text-sm">24h Change</span>
//                                 <div className={`flex items-center ${isPriceUp ? 'text-green-500' : 'text-red-500'}`}>
//                                     {isPriceUp ? (
//                                         <TrendingUp className="h-3 w-3 mr-1" />
//                                     ) : (
//                                         <TrendingDown className="h-3 w-3 mr-1" />
//                                     )}
//                                     <span className="font-medium">
//                                         {coin.item.data.price_change_percentage_24h.inr?.toFixed(2)}%
//                                     </span>
//                                 </div>
//                             </div>

//                             <div className="flex justify-between">
//                                 <span className="text-gray-400 text-sm">Market Cap</span>
//                                 <span className="text-white font-medium">{coin.item.data.market_cap}</span>
//                             </div>
//                         </div>
//                     ) : (
//                         <>
//                         </>
//                     )
//                 }

//             </div>

//             <div className={`h-1 w-full ${isPriceUp ? 'bg-green-500' : 'bg-red-500'} group-hover:w-full transition-all duration-300`}></div>
//         </Link>
//     );
// };

// export default CoinCard;





import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { add } from '../features/cart/cartSlice';

const CoinCard = ({ coin }) => {
    if (!coin || !coin.item || !coin.item.data) {
        return null; // prevents crashing due to undefined data
    }

    const isPriceUp = coin.item.data.price_change_percentage_24h.inr >= 0;

    return (
        <Link
            to={`/coins/${coin.item.id}`}
            className="bg-gray-800/80 backdrop-blur-sm rounded-lg overflow-hidden shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 border border-gray-700 hover:border-indigo-500/50 group"
        >
            <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <img
                            src={coin.item.large || coin.image}
                            alt={coin.item.name}
                            className="w-10 h-10 rounded-full object-contain"
                        />
                        <div>
                            <h3 className="font-medium text-white text-lg">
                                {coin.item.name}{' '}
                                <span className="text-gray-400 text-sm uppercase">
                                    {coin.item.symbol}
                                </span>
                            </h3>
                            <p className="text-gray-400 text-xs">
                                Rank #{coin.item.market_cap_rank}
                            </p>
                        </div>
                    </div>
                    <button
                        className="p-2 rounded-full bg-gray-700 hover:bg-indigo-600 text-gray-300 hover:text-white transition-colors duration-200"
                        aria-label="Add to cart"
                    >
                        <Plus className="h-4 w-4" />
                    </button>
                </div>

                <div className="mt-4">
                    <div className="flex justify-between mb-2">
                        <span className="text-gray-400 text-sm">Price</span>
                        <span className="text-white font-medium">
                            {coin.item.data.price}
                        </span>
                    </div>

                    <div className="flex justify-between mb-2">
                        <span className="text-gray-400 text-sm">24h Change</span>
                        <div
                            className={`flex items-center ${
                                isPriceUp ? 'text-green-500' : 'text-red-500'
                            }`}
                        >
                            {isPriceUp ? (
                                <TrendingUp className="h-3 w-3 mr-1" />
                            ) : (
                                <TrendingDown className="h-3 w-3 mr-1" />
                            )}
                            <span className="font-medium">
                                {coin.item.data.price_change_percentage_24h.inr.toFixed(2)}%
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-between">
                        <span className="text-gray-400 text-sm">Market Cap</span>
                        <span className="text-white font-medium">
                            {coin.item.data.market_cap}
                        </span>
                    </div>
                </div>
            </div>

            <div
                className={`h-1 w-full ${
                    isPriceUp ? 'bg-green-500' : 'bg-red-500'
                } group-hover:w-full transition-all duration-300`}
            ></div>
        </Link>
    );
};

export default CoinCard;
