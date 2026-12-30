import {configureStore} from '@reduxjs/toolkit';
import authReducer from './authSlice';
import patientsReducer from './patientsSlice';
import doctorsReducer from './doctorsSlice';
import appointmentsReducer from './appointmentsSlice';
import searchReducer from './searchSlice';
import modalReducer from './modalSlice';

export const store=configureStore({
    reducer:{
        auth:authReducer,
        patients:patientsReducer,
        doctors:doctorsReducer,
        appointments:appointmentsReducer,
        search:searchReducer,
        modal:modalReducer,
    },
});

export default store;