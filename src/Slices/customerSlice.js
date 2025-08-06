import {createSlice} from '@reduxjs/toolkit'
export const customerSlice = createSlice({
    name:"customer",
    initialState:{
        customers:[],
        list:0,
        formValues:{
            customerName:"",
            phone:"",
            email:"",
            address:"", 
        }

    },
    reducers:{
        setCustomer: (state,action)=>{
            state.customers = action.payload;
        },
        setTotal: (state,action)=>{
            state.list = action.payload;
        }  ,
        setFormValues:(state,action)=>{
            const {name,value}= action.payload;
            state.formValues[name] = value;
        } ,
        resetFromValues:(state)=>{
            Object.keys(state.formValues).forEach((key)=>{
                state.formValues[key]= "";
            })
        }
    }
})
export const {setCustomer,setTotal,setFormValues,resetFromValues} = customerSlice.actions;
export default customerSlice.reducer;