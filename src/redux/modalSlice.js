
import { createSlice } from '@reduxjs/toolkit';

// Un seul modal ouvert à la fois, pour toutes les pages.
// type: 'add' | 'edit' | 'delete' | 'view'   page: 'patients' | 'doctors' | 'appointments'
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
