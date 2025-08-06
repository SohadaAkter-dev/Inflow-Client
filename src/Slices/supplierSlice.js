import {createSlice} from '@reduxjs/toolkit'
export const supplierSlice = createSlice({
    name:"supplier",
    initialState:{
        suppliers:[],
        list:0,
        formValues:{
            supplierName:"",
            phone:"",
            email:"",
            address:"", 
        }

    },
    reducers:{
        setSupplier: (state,action)=>{
            state.suppliers = action.payload;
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
export const {setSupplier,setTotal,setFormValues,resetFromValues} = supplierSlice.actions;
export default supplierSlice.reducer;