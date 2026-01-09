import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name:'cart',
    initialState:{
        items:["lipstick","lipbalm"],
    },
    reducers:{
        addItem: (state,action)=> {
            state.items.push(action.payload);            //addItem is the action
        } ,
        removeItem : (state,action) => {
            state.items.pop()
        }   ,
        clearCart : (state,action) => {
            state.items.length = 0;
        } ,

    }
});

// reducers are exported as default , actions as named export

export const {addItem,removeItem,clearCart} = cartSlice.actions ;
export default cartSlice.reducer ;