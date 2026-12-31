
import { createSlice } from '@reduxjs/toolkit';

const initialState = { type: null, page: null, item: null };

const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        openModal: (state, action) => {
            const { type, page, item = null } = action.payload;
            state.type = type;
            state.page = page;
            state.item = item;
        },
        closeModal: () => initialState,
    },
});

export const { openModal, closeModal } = modalSlice.actions;
export default modalSlice.reducer;
