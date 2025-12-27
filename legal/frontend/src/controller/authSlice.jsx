import { createSlice } from "@reduxjs/toolkit";
import { loginUser } from "../api/autApi";

const loginSlice = createSlice({
    name:'login',
    initialState:{
        user:null,
        token:null,
        loading:false,
        error:null
    },
    reducers:{
        logout:(state)=>{
            state.user = null;
            state.token = null;

            localStorage.removeItem("User");
            localStorage.removeItem("Token")
        }
    },
    extraReducers: (builder)=>{
        builder
        .addCase(loginUser.pending, (state)=>{
            state.loading = true,
            state.error = null
        })
        .addCase(loginUser.fulfilled,(state,action)=>{
            state.loading = false,
            state.user = action.payload.user,
            state.token = action.payload.token

            localStorage.setItem("User",JSON.stringify(action.payload.user)),
            localStorage.setItem("Token",action.payload.token)
        })
        .addCase(loginUser.rejected,(state,action)=>{
            state.loading= false,
            state.error = action.payload
        })
    }
})

export const {logout} = loginSlice.actions;

export default loginSlice.reducer