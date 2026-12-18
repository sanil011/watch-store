import { createSlice } from '@reduxjs/toolkit'
import { getWatchBySlug } from './watches'

const initialState = { items: [] }

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        setItems: (state, action) => {
            state.items = action.payload;
        },
        addItem: (state, action) => {
            const id = action.payload;
            const existing = state.items.find((item) => item.id === id);
            if (existing) {
                existing.quantity += 1;
                return;
            }
            const watch = getWatchBySlug(id);
            state.items.push({ id, name: watch.name, price: Number(watch.price), quantity: 1 });
        },
        decrementItem: (state, action) => {
            const existing = state.items.find((item) => item.id === action.payload);
            if (!existing) return;
            existing.quantity -= 1;
            if (existing.quantity === 0) {
                state.items = state.items.filter((item) => item.id !== action.payload);
            }
        },
        removeItem: (state, action) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
        },
        clearCart: (state) => {
            state.items = [];
        },
    }
})

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
    state.cart.items.reduce((count, item) => count + item.quantity, 0);

export const selectSubtotal = (state) =>
    state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export default cartSlice.reducer
export const cartActions = cartSlice.actions;
