import {createSlice} from '@reduxjs/toolkit'
export const ExpenseTypeSlice = createSlice({
    name:"expensetype",
    initialState:{
        expensetypes:[],
        list:0,
        formValues:{
            name:""  
        }

    },
    reducers:{
        setExpenseTypeList: (state,action)=>{
            state.expensetypes = action.payload;
        },
        setTotal: (state,action)=>{
            state.list = action.payload;
        }  ,
        setFormValues:(state,action)=>{
            const {name,value}= action.payload;
            state.formValues[name] = value;
        } ,
        resetFromValues:(state,action)=>{
            Object.keys(state.formValues).forEach((key)=>{
                state.formValues[key]= "";
            })
        }
    }
})
export const {setExpenseTypeList,setTotal,setFormValues,resetFromValues} = ExpenseTypeSlice.actions;
export default ExpenseTypeSlice.reducer;