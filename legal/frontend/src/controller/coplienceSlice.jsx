import { createSlice } from "@reduxjs/toolkit";
import { createComplienceAct, deleteComplienceAct, getComplienceAct, updateComplienceAct, getCountWithStatus, getAllCompliencAct, importExcel } from "../api/complienceApi";


const complienceSlice = createSlice({
    name: "complienceAct",
    initialState: {
        items: [],
        loading: false,
        error: null,

        cList: [],
        deleteList: [],
        updatedList: [],
        count: {
            Pending: 0,
            Compliant: 0,
            Non_Compliant: 0,
            Overdue: 0
        },
        allRecords: [],
        uploadResult:null

    },
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(createComplienceAct.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(createComplienceAct.fulfilled, (state, action) => {
                state.loading = false,
                    state.items = action.payload
            })
            .addCase(createComplienceAct.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })

            .addCase(getComplienceAct.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(getComplienceAct.fulfilled, (state, action) => {
                state.loading = false,
                    state.cList = action.payload
            })
            .addCase(getComplienceAct.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })

            .addCase(deleteComplienceAct.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(deleteComplienceAct.fulfilled, (state, action) => {
                state.loading = false,
                    state.deleteList = action.payload
            })
            .addCase(deleteComplienceAct.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })

            .addCase(updateComplienceAct.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(updateComplienceAct.fulfilled, (state, action) => {
                state.loading = false,
                    state.updatedList = action.payload
            })
            .addCase(updateComplienceAct.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })

            .addCase(getCountWithStatus.pending, (state) => {
                state.loading = true;
                state.error = null
            })
            .addCase(getCountWithStatus.fulfilled, (state, action) => {
                state.loading = false;
                state.count = action.payload
            })
            .addCase(getCountWithStatus.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload
            })

            .addCase(getAllCompliencAct.pending, (state) => {
                state.loading = true;
                state.error = null
            })
            .addCase(getAllCompliencAct.fulfilled, (state, action) => {
                state.loading = false;
                state.allRecords = action.payload?.data
            })
            .addCase(getAllCompliencAct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload
            })

            .addCase(importExcel.pending, (state) => {
                state.loading = true;
                state.error = null
            })
            .addCase(importExcel.fulfilled, (state, action) => {
                state.loading = false;
                state.uploadResult = action.payload?.data
            })
            .addCase(importExcel.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload
            })
  
    }
})

export default complienceSlice.reducer