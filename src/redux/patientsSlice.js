
import { createSlice } from '@reduxjs/toolkit';

const initialState = [
    {
        id: 1,
        name: "Ahmad Ahmadi",
        age: 25,
        gender: "Male",
        phone: "0612345678",
        email: "ahmed@gmail.com",
        address: "Tetouan"
    },
    {
        id: 2,
        name: "Sara Sarati",
        age: 30,
        gender: "Female",
        phone: "0623456789",
        email: "sara@gmail.com",
        address: "Tanger"
    }
];

const patientsSlice = createSlice({
    name: 'patients',
    initialState,
    reducers: {
        addPatient: (state, action) => {
            state.push(action.payload);
        },

        updatePatient: (state, action) => {
            return state.map(p => {
                if (p.id === action.payload.id) {
                    return { ...p, ...action.payload };
                }
                return p;
            });
        },

        deletePatient: (state, action) => {
            return state.filter(
                p => p.id !== action.payload
            );
        }
    }
});

export const {
    addPatient,
    updatePatient,
    deletePatient
} = patientsSlice.actions;

export default patientsSlice.reducer;
