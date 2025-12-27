import axios from "axios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const createComplienceAct = createAsyncThunk(
    'complienceActivity/createCompliencAct',
    async (data, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("Token");
            const response = await axios({
                method: import.meta.env.VITE_API_METHOD_POST,
                url: `${import.meta.env.VITE_API_URL}/complienceactivity/create`,
                data: data,
                headers: {
                    Authorization: token
                }
            })
            return response.data
        } catch (error) {
            const message =
                error.response?.data?.message || error.message || 'Something went wrong';
            return rejectWithValue(message);
        }
    }
)

export const getComplienceAct = createAsyncThunk(
    'complienceActivity/getCompliencAct',
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("Token");
            const response = await axios({
                method: import.meta.env.VITE_API_METHOD_GET,
                url: `${import.meta.env.VITE_API_URL}/complienceactivity/get`,
                headers: {
                    Authorization: token
                }
            })
            return response.data
        } catch (error) {
            const message =
                error.response?.data?.message || error.message || 'Something went wrong';
            return rejectWithValue(message)
        }

    }
)

export const deleteComplienceAct = createAsyncThunk(
    'complienceActivity/deleteComplienceAct',
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("Token");

            const response = await axios({
                method: import.meta.env.VITE_API_METHOD_PUT,
                url: `${import.meta.env.VITE_API_URL}/complienceactivity/delete/${id}`,
                headers: {
                    Authorization: token
                }
            })
            return response.data;
        } catch (error) {
            const message =
                error.response?.data?.message || error.message || 'Something went wrong';
            return rejectWithValue(message)
        }
    }
)

export const updateComplienceAct = createAsyncThunk(
    'complienceActivity/updateComplienceAct',
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("Token");

            const response = await axios({
                method: import.meta.env.VITE_API_METHOD_PUT,
                url: `${import.meta.env.VITE_API_URL}/complienceactivity/update/${id}`,
                data: data,
                headers: {
                    Authorization: token,
                    "Content-Type": "multipart/form-data",
                }
            })
            return response.data;
        } catch (error) {
            const message =
                error.response?.data?.message || error.message || 'Something went wrong';
            return rejectWithValue(message)
        }
    }
)

export const getCountWithStatus = createAsyncThunk(
    'complienceActivity/getCountWIthStatus',
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("Token");

            const response = await axios({
                method: import.meta.env.VITE_API_METHOD_GET,
                url: `${import.meta.env.VITE_API_URL}/complienceactivity/getCount`,
                headers: {
                    Authorization: token
                }
            })
            return response.data;
        } catch (error) {
            const message =
                error.response?.data?.message || error.message || 'Something went wrong';
            return rejectWithValue(message)
        }
    }
)

export const getAllCompliencAct = createAsyncThunk(
    'complienceActivity/getAllCompliencAct',
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("Token");

            const response = await axios({
                method: import.meta.env.VITE_API_METHOD_GET,
                url: `${import.meta.env.VITE_API_URL}/complienceactivity/getAll`,
                headers: {
                    Authorization: token
                }
            })
            return response.data;
        } catch (error) {
            const message =
                error.response?.data?.message || error.message || 'Something went wrong';
            return rejectWithValue(message)
        }
    }
)

export const importExcel = createAsyncThunk(
    'complienceActivity/importExcel',
    async (file, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("Token");

            const formData = new FormData();
      formData.append("file", file);

            const response = await axios({
                method: import.meta.env.VITE_API_METHOD_POST,
                url: `${import.meta.env.VITE_API_URL}/complienceactivity/importExcel`,
                formData,
                headers: {
                    Authorization: token,
                    "Content-Type": "multipart/form-data"
                }
            })
            return response.data;
        } catch (error) {
            const message =
                error.response?.data?.message || error.message || 'Something went wrong';
            return rejectWithValue(message)
        }
    }
)

