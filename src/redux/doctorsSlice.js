import { createSlice } from '@reduxjs/toolkit';

const initialState = [
    { id: 1, name: "Dr. Karim Alaoui", specialty: "Cardiologie", phone: "0611223344", email: "karim@clinic.com" },
    { id: 2, name: "Dr. Leila Bennani", specialty: "Pédiatrie", phone: "0622334455", email: "leila@clinic.com" },
    { id: 3, name: "Dr. Omar Idrissi", specialty: "Dermatologie", phone: "0633445566", email: "omar@clinic.com" }
];

const doctorsSlice = createSlice({
    name: 'doctors',
    initialState,
    reducers: {
        addDoctor: (state, action) => {
            state.push(action.payload);
        },
        updateDoctor: (state, action) => {
            return state.map(d => d.id === action.payload.id ? { ...d, ...action.payload } : d);
        },
        deleteDoctor: (state, action) => {
            return state.filter(d => d.id !== action.payload);
        }
    }
});

export const { addDoctor, updateDoctor, deleteDoctor } = doctorsSlice.actions;
export default doctorsSlice.reducer;
