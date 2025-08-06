import {createSlice} from '@reduxjs/toolkit'
export const CategorySlice = createSlice({
    name:"category",
    initialState:{
        categories:[],
        list:0,
        formValues:{
            name:""  
        }

    },
    reducers:{
        setCategory: (state,action)=>{
            state.categories = action.payload;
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
export const {setCategory,setTotal,setFormValues,resetFromValues} = CategorySlice.actions;
export default CategorySlice.reducer;