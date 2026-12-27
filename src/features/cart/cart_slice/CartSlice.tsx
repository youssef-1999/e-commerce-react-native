import { createSlice, PayloadAction, WritableNonArrayDraft } from "@reduxjs/toolkit";
import { CartEntry, CartResponse } from "../models/CartResponse";
import { ProductModel } from "../../../model/ProductModel";
import type { RootState } from '../../../AppStore';
interface cartState{
    response:CartResponse


}
const initialState:cartState={
    response:{
        status: "",
        numOfCartItems: 0,
        cartId: "",
        data:{
              _id: "",
              cartOwner: "",
              products: [],
              totalCartPrice:0 ,
        } 
    }
}
 const cartSlice=createSlice({
name:"cart",
initialState:initialState,
reducers:{
    addToCart: (state, action: PayloadAction<ProductModel>) => {
        const product:ProductModel=action.payload;
        const cartEntries:WritableNonArrayDraft<CartEntry>[]=state.response.data.products;
       const cartEntry= cartEntries.find((item)=>item.product._id===product._id)
       if(cartEntry){
        cartEntry.count++
       }
       else {
        cartEntries.push({
      count: 1,
      _id: product._id,
      product: {
        _id: product._id,
        id: product.id,
        title: product.title,
        quantity: product.quantity,
        imageCover: product.imageCover,
        ratingsAverage: product.ratingsAverage,
      },
      price: product.priceAfterDiscount ?? product.price,
    });
       }

    },
    updateCartQty: (state, action: PayloadAction<{ count: number; productId: string }>) => {
        const { productId, count } = action.payload;
        const cartEntries = state.response.data.products;
        const cartEntry = cartEntries.find((item) => item.product._id === productId);
        if (cartEntry) {
            cartEntry.count = count;
        }
    },
    removeFromCart: (state, action: PayloadAction<{ _id: string }>) => {
        const productId = action.payload._id;
        state.response.data.products = state.response.data.products.filter(
            (item) => item.product._id !== productId,
        );
    },
}
})

export const { addToCart, updateCartQty, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer

export const selectProductCount = (state: RootState,productId:string) =>
    state.cart.response.data.products.find((item)=>item.product._id===productId)