import { configureStore } from "@reduxjs/toolkit";
import cartSlice from './features/cart/cart_slice/CartSlice';
import { useDispatch, useSelector } from 'react-redux';

export const AppStore=configureStore({
    reducer:{
        cart:cartSlice
    }
})

export type RootState = ReturnType<typeof AppStore.getState>
export type AppDispatch = typeof AppStore.dispatch

export const useAppSelector = useSelector.withTypes<RootState>()
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
