import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { remove } from '../features/cart/cartSlice';

const CartPage = () => {

    const dispatch = useDispatch()

    const { cartItems } = useSelector(state => state.cart)

    const totalValue = cartItems.reduce((p, c) => p + c.market_data.current_price.inr, 0)

    const removeFromCart = (id) => {
        dispatch(remove(id))
    }




    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
            <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <Link to="/" className="flex items-center text-indigo-400 hover:text-indigo-300 mb-8 transition-colors">
                    <ArrowLeft className="mr-2 h-5 w-5" />
                    Back to Home
                </Link>

                <div className="flex items-center gap-3 mb-8">
                    <ShoppingCart className="text-indigo-500 h-8 w-8" />
                    <h1 className="text-3xl font-bold">Your Cart</h1>
                </div>

                {cartItems.length === 0 ? (
                    <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg p-8 text-center">
                        <ShoppingCart className="mx-auto h-16 w-16 text-gray-600 mb-4" />
                        <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
                        <p className="text-gray-400 mb-6">
                            Looks like you haven't added any cryptocurrencies to your cart yet.
                        </p>
                        <Link
                            to="/"
                            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden">
                                <table className="min-w-full divide-y divide-gray-700">
                                    <thead className="bg-gray-700/50">
                                        <tr>
                                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                                Coin
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                                                Price
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-300 uppercase tracking-wider">
                                                Quantity
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                                                Total
                                            </th>
                                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-gray-800/50 divide-y divide-gray-700">
                                        {cartItems.map((item) => (
                                            <tr key={item.id} className="hover:bg-gray-700/50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <Link to={`/coins/${item.id}`} className="flex items-center">
                                                            <img
                                                                className="h-10 w-10 rounded-full mr-3"
                                                                src={item.image.large}
                                                                alt={item.name}
                                                            />
                                                            <div>
                                                                <div className="text-sm font-medium text-white">{item.name}</div>
                                                                <div className="text-sm text-gray-400 uppercase">{item.symbol}</div>
                                                            </div>
                                                        </Link>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm text-white">
                                                    {item.market_data.current_price.inr}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center justify-center">
                                                        <button

                                                            className="p-1 rounded-md bg-gray-700 hover:bg-gray-600 transition-colors"
                                                        >
                                                            <Minus className="h-4 w-4" />
                                                        </button>
                                                        <span className="mx-3 w-8 text-center">{1}</span>
                                                        <button

                                                            className="p-1 rounded-md bg-gray-700 hover:bg-gray-600 transition-colors"
                                                        >
                                                            <Plus className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium text-white">
                                                    0
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-red-400 hover:text-red-300 transition-colors"
                                                    >
                                                        <Trash2 className="h-5 w-5" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="mt-4 flex justify-end">
                                <button
                                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Clear Cart
                                </button>
                            </div>
                        </div>

                        <div className="lg:col-span-1">
                            <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
                                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                                <div className="mb-4">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-gray-400">Items</span>
                                        <span>123</span>
                                    </div>
                                    <div className="flex justify-between font-medium text-lg pt-4 border-t border-gray-700">
                                        <span>Total Value</span>
                                        <span>{totalValue}</span>
                                    </div>
                                </div>
                                <button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-colors">
                                    Checkout
                                </button>
                                <p className="text-xs text-gray-400 text-center mt-2">
                                    This is a demo app. No actual purchases will be made.
                                </p>
                            </div>

                            <div className="mt-6 bg-indigo-900/30 border border-indigo-800/50 rounded-lg p-4">
                                <h3 className="font-medium mb-2">About Your Cart</h3>
                                <p className="text-sm text-gray-400">
                                    Your cart allows you to keep track of cryptocurrencies you're interested in.
                                    This is for demonstration purposes only and does not involve real transactions.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartPage;