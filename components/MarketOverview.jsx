import React from 'react';
import { BarChart3, TrendingUp, TrendingDown } from 'lucide-react';



const MarketOverview = () => {

    let coins = [
        {
            "id": "bitcoin",
            "symbol": "btc",
            "name": "Bitcoin",
            "image": "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?1696501400",
            "current_price": 93823,
            "market_cap": 1864051116940,
            "market_cap_rank": 1,
            "fully_diluted_valuation": 1864051116940,
            "total_volume": 20157285975,
            "high_24h": 95111,
            "low_24h": 93704,
            "price_change_24h": -316.1062050967739,
            "price_change_percentage_24h": -0.33578,
            "market_cap_change_24h": -4254747940.018799,
            "market_cap_change_percentage_24h": -0.22773,
            "circulating_supply": 19860971,
            "total_supply": 19860971,
            "max_supply": 21000000,
            "ath": 108786,
            "ath_change_percentage": -13.79546,
            "ath_date": "2025-01-20T09:11:54.494Z",
            "atl": 67.81,
            "atl_change_percentage": 138197.37878,
            "atl_date": "2013-07-06T00:00:00.000Z",
            "roi": null,
            "last_updated": "2025-05-06T12:12:24.661Z",
            "price_change_percentage_24h_in_currency": -0.33578481737381094
        },
        {
            "id": "ethereum",
            "symbol": "eth",
            "name": "Ethereum",
            "image": "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png?1696501628",
            "current_price": 1771.31,
            "market_cap": 213815781065,
            "market_cap_rank": 2,
            "fully_diluted_valuation": 213815781065,
            "total_volume": 9617902793,
            "high_24h": 1828.15,
            "low_24h": 1767.68,
            "price_change_24h": -33.83049980470082,
            "price_change_percentage_24h": -1.87412,
            "market_cap_change_24h": -3988356255.690735,
            "market_cap_change_percentage_24h": -1.83117,
            "circulating_supply": 120732501.5221701,
            "total_supply": 120732501.5221701,
            "max_supply": null,
            "ath": 4878.26,
            "ath_change_percentage": -63.77064,
            "ath_date": "2021-11-10T14:24:19.604Z",
            "atl": 0.432979,
            "atl_change_percentage": 408086.75401,
            "atl_date": "2015-10-20T00:00:00.000Z",
            "roi": {
                "times": 24.23710605215349,
                "currency": "btc",
                "percentage": 2423.710605215349
            },
            "last_updated": "2025-05-06T12:12:24.492Z",
            "price_change_percentage_24h_in_currency": -1.8741170677394638
        },
        {
            "id": "tether",
            "symbol": "usdt",
            "name": "Tether",
            "image": "https://coin-images.coingecko.com/coins/images/325/large/Tether.png?1696501661",
            "current_price": 0.999808,
            "market_cap": 149330919272,
            "market_cap_rank": 3,
            "fully_diluted_valuation": 149330919272,
            "total_volume": 36963563371,
            "high_24h": 1,
            "low_24h": 0.999779,
            "price_change_24h": -0.000240647110803072,
            "price_change_percentage_24h": -0.02406,
            "market_cap_change_24h": -36640232.379852295,
            "market_cap_change_percentage_24h": -0.02453,
            "circulating_supply": 149359355091.2508,
            "total_supply": 149359355091.2508,
            "max_supply": null,
            "ath": 1.32,
            "ath_change_percentage": -24.43194,
            "ath_date": "2018-07-24T00:00:00.000Z",
            "atl": 0.572521,
            "atl_change_percentage": 74.6377,
            "atl_date": "2015-03-02T00:00:00.000Z",
            "roi": null,
            "last_updated": "2025-05-06T12:12:25.300Z",
            "price_change_percentage_24h_in_currency": -0.02406353230750961
        },
        {
            "id": "ripple",
            "symbol": "xrp",
            "name": "XRP",
            "image": "https://coin-images.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png?1696501442",
            "current_price": 2.09,
            "market_cap": 122428803581,
            "market_cap_rank": 4,
            "fully_diluted_valuation": 209238407493,
            "total_volume": 2093047213,
            "high_24h": 2.16,
            "low_24h": 2.09,
            "price_change_24h": -0.05458211957272541,
            "price_change_percentage_24h": -2.54228,
            "market_cap_change_24h": -3032086209.7694855,
            "market_cap_change_percentage_24h": -2.41676,
            "circulating_supply": 58503545101,
            "total_supply": 99986181777,
            "max_supply": 100000000000,
            "ath": 3.4,
            "ath_change_percentage": -38.5393,
            "ath_date": "2018-01-07T00:00:00.000Z",
            "atl": 0.00268621,
            "atl_change_percentage": 77656.90959,
            "atl_date": "2014-05-22T00:00:00.000Z",
            "roi": null,
            "last_updated": "2025-05-06T12:12:24.259Z",
            "price_change_percentage_24h_in_currency": -2.5422847257890893
        },
        {
            "id": "binancecoin",
            "symbol": "bnb",
            "name": "BNB",
            "image": "https://coin-images.coingecko.com/coins/images/825/large/bnb-icon2_2x.png?1696501970",
            "current_price": 594.83,
            "market_cap": 86701001882,
            "market_cap_rank": 5,
            "fully_diluted_valuation": 86701001882,
            "total_volume": 758124950,
            "high_24h": 599.69,
            "low_24h": 593.66,
            "price_change_24h": 0.289556,
            "price_change_percentage_24h": 0.0487,
            "market_cap_change_24h": 84326698,
            "market_cap_change_percentage_24h": 0.09736,
            "circulating_supply": 145887575.79,
            "total_supply": 145887575.79,
            "max_supply": 200000000,
            "ath": 788.84,
            "ath_change_percentage": -24.76052,
            "ath_date": "2024-12-04T10:35:25.220Z",
            "atl": 0.0398177,
            "atl_change_percentage": 1490498.00655,
            "atl_date": "2017-10-19T00:00:00.000Z",
            "roi": null,
            "last_updated": "2025-05-06T12:12:24.509Z",
            "price_change_percentage_24h_in_currency": 0.04870264219882707
        },
        {
            "id": "solana",
            "symbol": "sol",
            "name": "Solana",
            "image": "https://coin-images.coingecko.com/coins/images/4128/large/solana.png?1718769756",
            "current_price": 142.81,
            "market_cap": 73810316220,
            "market_cap_rank": 6,
            "fully_diluted_valuation": 85472124013,
            "total_volume": 2720762589,
            "high_24h": 147.42,
            "low_24h": 142.49,
            "price_change_24h": -1.6106836167165568,
            "price_change_percentage_24h": -1.11525,
            "market_cap_change_24h": -866526277.1900787,
            "market_cap_change_percentage_24h": -1.16037,
            "circulating_supply": 518188196.6453134,
            "total_supply": 600060371.96806,
            "max_supply": null,
            "ath": 293.31,
            "ath_change_percentage": -51.41424,
            "ath_date": "2025-01-19T11:15:27.957Z",
            "atl": 0.500801,
            "atl_change_percentage": 28355.97079,
            "atl_date": "2020-05-11T19:35:23.449Z",
            "roi": null,
            "last_updated": "2025-05-06T12:12:24.300Z",
            "price_change_percentage_24h_in_currency": -1.1152464902927133
        },
        {
            "id": "usd-coin",
            "symbol": "usdc",
            "name": "USDC",
            "image": "https://coin-images.coingecko.com/coins/images/6319/large/usdc.png?1696506694",
            "current_price": 0.999946,
            "market_cap": 61732549535,
            "market_cap_rank": 7,
            "fully_diluted_valuation": 61736899442,
            "total_volume": 9654122066,
            "high_24h": 1,
            "low_24h": 0.999897,
            "price_change_24h": -0.000004892398783873,
            "price_change_percentage_24h": -0.00049,
            "market_cap_change_24h": 253856490,
            "market_cap_change_percentage_24h": 0.41292,
            "circulating_supply": 61738455189.4892,
            "total_supply": 61742805512.72529,
            "max_supply": null,
            "ath": 1.17,
            "ath_change_percentage": -14.7352,
            "ath_date": "2019-05-08T00:40:28.300Z",
            "atl": 0.877647,
            "atl_change_percentage": 13.93031,
            "atl_date": "2023-03-11T08:02:13.981Z",
            "roi": null,
            "last_updated": "2025-05-06T12:12:23.192Z",
            "price_change_percentage_24h_in_currency": -0.0004892639802634971
        },
        {
            "id": "dogecoin",
            "symbol": "doge",
            "name": "Dogecoin",
            "image": "https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png?1696501409",
            "current_price": 0.1657,
            "market_cap": 24695101917,
            "market_cap_rank": 8,
            "fully_diluted_valuation": 24697113792,
            "total_volume": 736850484,
            "high_24h": 0.172282,
            "low_24h": 0.165102,
            "price_change_24h": -0.005567517771991798,
            "price_change_percentage_24h": -3.25078,
            "market_cap_change_24h": -788967412.7473679,
            "market_cap_change_percentage_24h": -3.09592,
            "circulating_supply": 149137236383.7052,
            "total_supply": 149149386383.7052,
            "max_supply": null,
            "ath": 0.731578,
            "ath_change_percentage": -77.43453,
            "ath_date": "2021-05-08T05:08:23.458Z",
            "atl": 0.0000869,
            "atl_change_percentage": 189861.93823,
            "atl_date": "2015-05-06T00:00:00.000Z",
            "roi": null,
            "last_updated": "2025-05-06T12:12:24.765Z",
            "price_change_percentage_24h_in_currency": -3.2507793064219372
        },
        {
            "id": "cardano",
            "symbol": "ada",
            "name": "Cardano",
            "image": "https://coin-images.coingecko.com/coins/images/975/large/cardano.png?1696502090",
            "current_price": 0.649293,
            "market_cap": 23383703768,
            "market_cap_rank": 9,
            "fully_diluted_valuation": 29196152497,
            "total_volume": 553724322,
            "high_24h": 0.671675,
            "low_24h": 0.646496,
            "price_change_24h": -0.014642285621446427,
            "price_change_percentage_24h": -2.20538,
            "market_cap_change_24h": -560389559.7245941,
            "market_cap_change_percentage_24h": -2.34041,
            "circulating_supply": 36041278715.38476,
            "total_supply": 45000000000,
            "max_supply": 45000000000,
            "ath": 3.09,
            "ath_change_percentage": -79.05457,
            "ath_date": "2021-09-02T06:00:10.474Z",
            "atl": 0.01925275,
            "atl_change_percentage": 3258.30936,
            "atl_date": "2020-03-13T02:22:55.044Z",
            "roi": null,
            "last_updated": "2025-05-06T12:12:24.481Z",
            "price_change_percentage_24h_in_currency": -2.205378190002137
        },
        {
            "id": "tron",
            "symbol": "trx",
            "name": "TRON",
            "image": "https://coin-images.coingecko.com/coins/images/1094/large/tron-logo.png?1696502193",
            "current_price": 0.2442,
            "market_cap": 23182069797,
            "market_cap_rank": 10,
            "fully_diluted_valuation": 23182120147,
            "total_volume": 483695241,
            "high_24h": 0.249767,
            "low_24h": 0.244091,
            "price_change_24h": -0.005073316434610287,
            "price_change_percentage_24h": -2.03524,
            "market_cap_change_24h": -458959879.06259155,
            "market_cap_change_percentage_24h": -1.94137,
            "circulating_supply": 94921795360.22511,
            "total_supply": 94922001522.92126,
            "max_supply": null,
            "ath": 0.431288,
            "ath_change_percentage": -43.38825,
            "ath_date": "2024-12-04T00:10:40.323Z",
            "atl": 0.00180434,
            "atl_change_percentage": 13431.79894,
            "atl_date": "2017-11-12T00:00:00.000Z",
            "roi": {
                "times": 127.52631921388858,
                "currency": "usd",
                "percentage": 12752.631921388858
            },
            "last_updated": "2025-05-06T12:12:23.486Z",
            "price_change_percentage_24h_in_currency": -2.0352424297770155
        }
    ]



    let isLoading = false
    // Calculate market metrics
    const totalMarketCap = "2.64T"
    const totalVolume = "62.8B"

    // Calculate average 24h change
    const avg24hChange = '-1.32%'
    const isMarketUp = avg24hChange >= 0;


    if (isLoading) {
        return (
            <div className="bg-gray-800/70 backdrop-blur-sm border border-gray-700 rounded-lg p-6 mb-8">
                <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="text-indigo-500 h-6 w-6" />
                    <h2 className="text-white text-xl font-semibold">Market Overview</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[...Array(3)].map((_, index) => (
                        <div key={index} className="bg-gray-700/50 h-24 rounded-lg animate-pulse"></div>
                    ))}
                </div>
            </div>
        );
    }



    return (
        <div className="bg-gray-800/70 backdrop-blur-sm border border-gray-700 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="text-indigo-500 h-6 w-6" />
                <h2 className="text-white text-xl font-semibold">Market Overview</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-700/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Total Market Cap</p>
                    <p className="text-white text-xl font-medium">{totalMarketCap}</p>
                </div>

                <div className="bg-gray-700/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">24h Trading Volume</p>
                    <p className="text-white text-xl font-medium">{totalVolume}</p>
                </div>

                <div className="bg-gray-700/50 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Avg. 24h Change</p>
                    <div className={`flex items-center ${isMarketUp ? 'text-green-500' : 'text-red-500'}`}>
                        {isMarketUp ? (
                            <TrendingUp className="h-5 w-5 mr-1" />
                        ) : (
                            <TrendingDown className="h-5 w-5 mr-1" />
                        )}
                        <p className="text-xl font-medium">{avg24hChange}%</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MarketOverview;