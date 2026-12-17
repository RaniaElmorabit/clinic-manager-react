import {configureStore} from '@reduxjs/toolkit';
import authReducer from './authSlice';
import patientsReducer from './patientsSlice';
import doctorsReducer from './doctorsSlice';
import appointmentsReducer from './appointmentsSlice';

export const store=configureStore({
    reducer:{
        auth:authReducer,
        patients:patientsReducer,
        doctors:doctorsReducer,
        appointments:appointmentsReducer,
    },
});

export default store;