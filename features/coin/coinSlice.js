import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const coinSlice = createSlice({
    name: 'coin',
    initialState: {
        coins: [],
        trendingCoins: [],
        coin: {},
        isLoading: false,
        isSuccess: false,
        isError: false
    },
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(getTrendingCoins.pending, (state, action) => {
                state.isLoading = true
                state.isSuccess = false
                state.isError = false
            })
            .addCase(getTrendingCoins.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.trendingCoins = action.payload
                state.isError = false
            })
            .addCase(getTrendingCoins.rejected, (state, action) => {
                state.isLoading = false
                state.isSuccess = false
                state.isError = true
                state.message = action.payload
            })
            .addCase(searchCoin.pending, (state, action) => {
                state.isLoading = true
                state.isSuccess = false
                state.isError = false
            })
            .addCase(searchCoin.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.coins = action.payload
                state.isError = false
            })
            .addCase(searchCoin.rejected, (state, action) => {
                state.isLoading = false
                state.isSuccess = false
                state.isError = true
                state.message = action.payload
            })
            .addCase(fetchCoin.pending, (state, action) => {
                state.isLoading = true
                state.isSuccess = false
                state.isError = false
            })
            .addCase(fetchCoin.fulfilled, (state, action) => {
                state.isLoading = false
                state.isSuccess = true
                state.coin = action.payload
                state.isError = false
            })
            .addCase(fetchCoin.rejected, (state, action) => {
                state.isLoading = false
                state.isSuccess = false
                state.isError = true
                state.message = action.payload
            })
    }
})

export default coinSlice.reducer


// Fetch Trending Coins
export const getTrendingCoins = createAsyncThunk("FETCH/TRENDING_COINS", async () => {
    try {
        const response = await axios.get('https://api.coingecko.com/api/v3/search/trending')
        return response.data.coins
    } catch (error) {
        console.log(error)
    }
})

// Search Coins
export const searchCoin = createAsyncThunk("SEARCH/COINS", async (query) => {


    try {
        const response = await axios.get(`https://api.coingecko.com/api/v3/search?query=${query}`)
        console.log(response)
        return response.data.coins
    } catch (error) {
        console.log(error)
    }
})

// Fetch Coins
export const fetchCoin = createAsyncThunk("FETCH/COIN", async (id) => {
    try {
        const response = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`)
        return response.data
    } catch (error) {
        console.log(error)
    }
})