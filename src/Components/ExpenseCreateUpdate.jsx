import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { store } from '../store/store'
import { setFormValues } from '../Slices/ExpenseSlice' 
import { useNavigate, useParams } from 'react-router-dom';
import { CreateAndUpdateExpenseTypeApi, DetailsExpenseType } from '../API/ExpenseTypeApi'; 
import { CreateAndUpdateExpenseApi, DetailsExpense, DropdownExpenseApi } from '../API/ExpenseApi';
 
const ExpenseCreateUpdate = () => {
    let[loading,setLoading] = useState(false)
    const navigate = useNavigate()
    
    const {id} = useParams()
    console.log(id)
    useEffect(()=>{
        (async()=>{
            await DropdownExpenseApi()
        })();
        if(id){
            DetailsExpense(id)
        }
    },[])
    
    const formValue = useSelector((state)=> state.expense.formValues)  
    console.log(formValue)
    const ExpenseTypeDropdown = useSelector((state)=> state.expense.expenseTypeDropdown)  
    console.log(ExpenseTypeDropdown)
    
    const handleCreateExpense= async(e)=>{
        e.preventDefault()
        if(formValue.expenseTypeId && formValue.amount && formValue.description){ 
        setLoading(true);
            let result = await CreateAndUpdateExpenseApi(formValue,id)
            if(result===true){
                setLoading(false)
                navigate('/expense-list')
            }
            else{
                setLoading(false)
            }
        }
            else{
            if(!formValue.expenseTypeId){
            toast.error("Expense Type is Require")
            } 
            if(!formValue.amount){
            toast.error("amount is Require")
            } 
            if(!formValue.description){
            toast.error("Description is Require")
            } 
        }
    }
    
    return (
        <div>
            <h1 className='text-3xl text-black font-bold mb-5'>{id?'Update Expense':'Create New Expense'}</h1>
            <form onSubmit={handleCreateExpense} className='flex justify-between flex-wrap'> 
            <div className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500"> 
            <select onChange={(e)=>{store
            .dispatch(setFormValues({name:'expenseTypeId',value:e.target.value}))}} value={formValue?.expenseTypeId} className="select select-primary w-full ">
            <option value={''}>Select Expense Type</option> 
            {
                ExpenseTypeDropdown?.map((type)=><option key={type._id} value={type._id}>{type.name}</option>)
            }
            </select>
            </div>  
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Amount
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"amount",value:e.target.value}))}} value={formValue?.amount} type="number" className="grow" placeholder="Enter Your amount" />
            </label>  
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Description
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"description",value:e.target.value}))}} value={formValue?.description} type="text" className="grow" placeholder="Enter Your description" />
            </label>  

            <div className='mt-[30px] w-[47%]'>
            <button className="btn btn-primary w-full text-white">{id?'Update Expense':'Create New Expense'}</button>
            </div>
            </form>
        </div>
    );
};

export default ExpenseCreateUpdate;