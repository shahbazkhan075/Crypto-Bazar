import { configureStore } from "@reduxjs/toolkit";
import coin from "./coin/coinSlice"
import auth from "./auth/authSlice"
import cart from "./cart/cartSlice"

const store = configureStore({
    reducer: {
        coin,
        auth,
        cart
    }
})


export default store




