import React from "react";
import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const loginUser = createAsyncThunk(
    'login/loginuser',
    async ({ email, password }, { rejectWithValue }) => {
        try{
        const response = await axios({
            method: import.meta.env.VITE_API_METHOD_POST,
            url: `${import.meta.env.VITE_API_URL}/user/login`,
            data: { email, password }
        })
        return response.data
    }catch(error){
        const message =
        error.response?.data?.message || error.message || 'Something went wrong';
      return rejectWithValue(message);
    }
}
)