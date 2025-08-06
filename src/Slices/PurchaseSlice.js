import {createSlice} from '@reduxjs/toolkit'
export const PurchaseSlice = createSlice({
    name:"purchase",
    initialState:{
        purchases:[],
        list:0,
        formValues:{
            supplierId:"",
            discount:"",
            vatTax:"",
            shippingCost:"",
            otherCost:"",   
            grandTotal:"",   
            Details:"",   
        },
        supplierDropdown: [],
        productDropdown: [],
        selectProductItems: []

    },
    reducers:{
        setFormValues: (state,action)=>{
            state.formValues[action.payload.name] = action.payload.value;
        },
        setPurchase: (state,action)=>{
            state.purchases = action.payload;
        },
        setTotal: (state,action)=>{
            state.list = action.payload;
        }  ,
        setSupplierDropdown: (state,action)=>{
            state.supplierDropdown = action.payload;
        },
        setProductDropdown: (state,action)=>{
            state.productDropdown = action.payload;
        },
        setSelectProductItems:(state,action)=>{
            state.selectProductItems.push(action.payload);
        } ,
        removeSelectProductItems:(state,action)=>{
            state.selectProductItems.splice(action.payload,1);
        } , 
        resetFromValues:(state)=>{
            state.formValues={
                supplierId:"",
                discount:0,
                vatTax:0,
                shippingCost:0,
                otherCost:0,
                grandTotal:0,
                Details:"",
            };
            state.selectProductItems=[];
        }
    }
})
export const {setPurchase,setTotal,setFormValues,resetFromValues,setSupplierDropdown,setProductDropdown,setSelectProductItems,removeSelectProductItems} = PurchaseSlice.actions;
export default PurchaseSlice.reducer;