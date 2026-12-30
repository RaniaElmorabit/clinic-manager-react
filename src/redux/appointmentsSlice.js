import { createSlice } from '@reduxjs/toolkit';

// status: "Confirmé" | "En attente" | "Annulé"
const initialState = [
    { id: 1, patientId: 1, doctorId: 1, date: "2027-01-05", time: "09:30", status: "Confirmé" },
    { id: 2, patientId: 2, doctorId: 2, date: "2027-01-06", time: "11:00", status: "En attente" }
];

const appointmentsSlice = createSlice({
    name: 'appointments',
    initialState,
    reducers: {
        addAppointment: (state, action) => {
            state.push(action.payload);
        },
        updateAppointment: (state, action) => {
            return state.map(a => a.id === action.payload.id ? { ...a, ...action.payload } : a);
        },
        deleteAppointment: (state, action) => {
            return state.filter(a => a.id !== action.payload);
        }
    }
});

export const { addAppointment, updateAppointment, deleteAppointment } = appointmentsSlice.actions;
export default appointmentsSlice.reducer;
