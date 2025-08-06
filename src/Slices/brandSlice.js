import {createSlice} from '@reduxjs/toolkit'
export const brandSlice = createSlice({
    name:"brand",
    initialState:{
        brands:[],
        list:0,
        formValues:{
            name:""  
        }

    },
    reducers:{
        setBrands: (state,action)=>{
            state.brands = action.payload;
        },
        setTotal: (state,action)=>{
            state.list = action.payload;
        }  ,
        setFormValues:(state,action)=>{
            state.formValues[`${action.payload.name}`]= action.payload.value
        } ,
        resetFromValues:(state,action)=>{
            Object.keys(state.formValues).forEach((key)=>{
                state.formValues[key]= "";
            })
        }
    }
})
export const {setBrands,setTotal,setFormValues,resetFromValues} = brandSlice.actions;
export default brandSlice.reducer;