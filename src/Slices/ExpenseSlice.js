import {createSlice} from '@reduxjs/toolkit'
export const ExpenseSlice = createSlice({
    name:"expense",
    initialState:{
        expenses:[],
        list:0,
        formValues:{
            expenseTypeId:"",
            amount:"",
            description:""
        },
      expenseTypeDropdown:[]
    },
    reducers:{
        setDropdown: (state,action)=>{
            state.expenseTypeDropdown = action.payload;
        },
        setExpenses: (state,action)=>{
            state.expenses = action.payload;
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
export const {setExpenses,setTotal,setFormValues,resetFromValues,setDropdown} = ExpenseSlice.actions;
export default ExpenseSlice.reducer;