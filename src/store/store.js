import {configureStore} from '@reduxjs/toolkit'
import customerSlice from '../Slices/customerSlice'
import supplierSlice from '../Slices/supplierSlice'
import ExpenseTypeSlice from '../Slices/ExpenseTypeSlice'
import ExpenseSlice from '../Slices/ExpenseSlice'
import brandSlice from '../Slices/brandSlice'
import CategorySlice from '../Slices/CategorySlice'
import ProductSlice from '../Slices/ProductSlice'
import PurchaseSlice from '../Slices/PurchaseSlice'
export const store = configureStore({
    reducer:{
     customer:customerSlice,
     supplier:supplierSlice,
     expensetype:ExpenseTypeSlice,
     expense:ExpenseSlice,
     brand:brandSlice,
     category:CategorySlice,
     product:ProductSlice,
     purchase: PurchaseSlice,
    }
})