import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { store } from '../store/store'
import { setFormValues } from '../Slices/ExpenseTypeSlice' 
import { useNavigate, useParams } from 'react-router-dom';
import { CreateAndUpdateExpenseTypeApi, DetailsExpenseType } from '../API/ExpenseTypeApi'; 
 
const ExpenseTypeCreateUpdate = () => {
    let[loading,setLoading] = useState(false)
    const navigate = useNavigate()
    const formValue = useSelector((state)=> state.expensetype.formValues)  
    // console.log(formValue)

    const {id} = useParams()
    console.log(id)
    useEffect(()=>{
        if(id){
        DetailsExpenseType(id)
        }
    },[id])
    
    
    const handleCreateExpenseType= async(e)=>{
        e.preventDefault()
        if(formValue.name){
        console.log(formValue)
        setLoading(true);
            let result = await CreateAndUpdateExpenseTypeApi(formValue,id)
            if(result===true){
                setLoading(false)
                navigate('/expense-type-list')
            }
            else{
                setLoading(false)
            }
        }
            else{
            if(!formValue.name){
                toast.error("Name is Require")
            } 
        }
    }
    
    return (
        <div>
            <h1 className='text-3xl text-black font-bold mb-5'>{id?'Update Expense Type':'Create New Expense Type'}</h1>
            <form onSubmit={handleCreateExpenseType} className='flex justify-between flex-wrap'> 
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Name
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"name",value:e.target.value}))}} value={formValue?.name} type="text" className="grow" placeholder="Enter Your Name" />
            </label>  

            <div className='mt-[30px] w-[47%]'>
            <button className="btn btn-primary w-full text-white">{id?'Update Expense Type':'Create New Expense Type'}</button>
            </div>
            </form>
        </div>
    );
};

export default ExpenseTypeCreateUpdate;