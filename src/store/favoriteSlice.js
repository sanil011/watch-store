import { createSlice } from '@reduxjs/toolkit'

const initialState = { ids: [] }

export const favoriteSlice = createSlice({
    name: "favorite",
    initialState,
    reducers: {
        addItem: (state, action) => {
            if (!state.ids.includes(action.payload)) {
                state.ids.push(action.payload);
            }
        },
        removeItem: (state, action) => {
            state.ids = state.ids.filter((id) => id !== action.payload);
        },
    }
})
export default favoriteSlice.reducer
export const favoriteActions = favoriteSlice.actions;
