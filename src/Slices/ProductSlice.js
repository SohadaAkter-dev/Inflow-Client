import {createSlice} from '@reduxjs/toolkit'
export const ProductSlice = createSlice({
    name:"product",
    initialState:{
        products:[],
        list:0,
        formValues:{
            categoryId:"",
            brandId:"",
            name:"",
            unit:"",
            details:"",
            images:[]  
        },
        brandDropdown: [],
        categoryDropdown: []

    },
    reducers:{
        setProducts: (state,action)=>{
            state.products = action.payload;
        },
        setTotal: (state,action)=>{
            state.list = action.payload;
        }  ,
        setBrandDropdown: (state,action)=>{
            state.brandDropdown = action.payload;
        },
        setCategoryDropdown: (state,action)=>{
            state.categoryDropdown = action.payload;
        },
        setFormValues:(state,action)=>{
            state.formValues[action.payload.name]= action.payload.value
        } ,
        resetFromValues:(state)=>{
            Object.keys(state.formValues).forEach((key)=>{
                state.formValues[key]= key === 'images' ? []:"";
            })
        }
    }
})
export const {setProducts,setTotal,setFormValues,resetFromValues,setBrandDropdown,setCategoryDropdown} = ProductSlice.actions;
export default ProductSlice.reducer;