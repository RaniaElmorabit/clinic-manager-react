import { createSlice } from '@reduxjs/toolkit';


const initialState = {
    patients: '',
    doctors: '',
    appointments: '',
};

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setSearch: (state, action) => {
            const { page, value } = action.payload;
            state[page] = value;
        },
        clearSearch: (state, action) => {
            state[action.payload] = '';
        },
    },
});

export const { setSearch, clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
