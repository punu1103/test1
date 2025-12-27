import { configureStore } from "@reduxjs/toolkit";
import loginReducer from '../controller/authSlice.jsx'
import complienceReducer from '../controller/coplienceSlice.jsx'

export const store = configureStore({
    reducer: {
        login: loginReducer,
        complienceAct: complienceReducer
    }
})