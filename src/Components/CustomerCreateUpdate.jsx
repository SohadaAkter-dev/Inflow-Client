import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { store } from '../store/store'
import { setFormValues } from '../Slices/customerSlice'
import { CreateAndUpdateCustomerApi, DetailsCustomer } from '../API/CustomerApi';
import { useNavigate, useParams } from 'react-router-dom';
 
const CustomerCreateUpdate = () => {
    let[loading,setLoading] = useState(false)
    const navigate = useNavigate()
    const formValue = useSelector((state)=> state.customer.formValues)  

    const {id} = useParams()
    console.log(id)
    useEffect(()=>{
        if(id){
            DetailsCustomer(id)
        }
    },[id])
    
    
    const handleCreateCustomer= async(e)=>{
        e.preventDefault()
        if(formValue. customerName && formValue.phone && formValue.email && formValue.address){
        console.log(formValue)
        setLoading(true);
            let result = await CreateAndUpdateCustomerApi(formValue,id)
            if(result===true){
                setLoading(false)
                navigate('/customer-list')
            }
            else{
                setLoading(false)
            }
        }
            else{
            if(!formValue.customerName){
                toast.error("Customer Name is Require")
            }
            if(!formValue.phone){
                toast.error("Phone is Require")
            }
            if(!formValue.email){
                toast.error("email is Require")
            }
            if(!formValue.address){
                toast.error("Address is Require")
            } 
        }
    }
    
    return (
        <div>
            <h1 className='text-3xl text-black font-bold mb-5'>{id?'Update Customer':'Create New Customer'}</h1>
            <form onSubmit={handleCreateCustomer} className='flex justify-between flex-wrap'>
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Name
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"customerName",value:e.target.value}))}}  value={formValue?.customerName} type="text" className="grow" placeholder="Enter Your Name" />
            </label>
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Email
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"email",value:e.target.value}))}} value={formValue?.email} type="email" className="grow" placeholder="Enter Your Email" />
            </label>  
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Phone
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"phone",value:e.target.value}))}} value={formValue?.phone} type="number" className="grow" placeholder="Enter Your Number" />
            </label>
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Address
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"address",value:e.target.value}))}} value={formValue?.address} type="text" className="grow" placeholder="Enter Your Address" />
            </label>  

            <div className='mt-[30px] w-[47%] mx-auto'>
            <button className="btn btn-primary w-full text-white">{id?'Update Customer':'Create New Customer'}</button>
            </div>
            </form>
        </div>
    );
};

export default CustomerCreateUpdate;