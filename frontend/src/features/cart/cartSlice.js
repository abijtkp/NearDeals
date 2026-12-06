
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    loading: false,
    fetchError:null,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        setCartLoading: (state, action) => {
            state.loading = action.payload;
        },

        setCartError: (state, action) => {
            state.fetchError = action.payload;
            state.loading = false;
        },

        setCart: (state, action) => {
            state.items = action.payload;
            state.loading = false;
            state.fetchError = null;
        },

        addToCart: (state, action) => {
            state.items.push(action.payload);
        },

        updateCartQuantity: (state, action) => {
            const item = state.items.find(
                (item) => item.id === action.payload.id
            );

            if (item) {
                item.quantity = action.payload.quantity;
            }
        },

        removeFromCart: (state, action) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload
            );
        },
    },
});

export const {
    setCartLoading,
    setCartError,
    setCart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
} = cartSlice.actions;

export default cartSlice.reducer;
