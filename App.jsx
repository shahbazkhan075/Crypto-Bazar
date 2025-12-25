import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import TrendingCoinsPage from './pages/TrendingCoinsPage'
import SearchPage from './pages/SearchPage'
import CartPage from './pages/CartPage'
import Login from './pages/LoginPage'
import Register from './pages/RegisterPage'
import CoinDetailsPage from './components/CoinDetails'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/trending' element={<TrendingCoinsPage />} />
        <Route path='/coins/:id' element={<CoinDetailsPage />} />
        <Route path='/search/:searchQuery' element={<SearchPage />} />
        <Route path='/cart' element={<CartPage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  )
}

export default App
