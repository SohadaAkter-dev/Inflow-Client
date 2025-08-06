import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { store } from '../store/store'
import { setFormValues } from '../Slices/brandSlice' 
import { useNavigate, useParams } from 'react-router-dom'; 
import { CreateAndUpdateBrandApi, DetailsBrand } from '../API/BrandApi';
import { setBrands } from '../Slices/brandSlice';
 
const BrandCreateUpdate = () => {
    let[loading,setLoading] = useState(false)
    const navigate = useNavigate()
    const formValue = useSelector((state)=> state.brand.formValues)  
    console.log(formValue)

    const {id} = useParams()
    console.log(id)
    useEffect(()=>{
        if(id){
        DetailsBrand(id)
        }
    },[id])
    
    
    const handleCreateBrand= async(e)=>{
        e.preventDefault()
        if(formValue.name){ 
        setLoading(true);
            let result = await CreateAndUpdateBrandApi(formValue,id)
            if(result===true){
                setLoading(false)
                navigate('/brand-list')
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
            <h1 className='text-3xl text-black font-bold mb-5'>{id?'Update Brand':'Create New Brand'}</h1>
            <form onSubmit={handleCreateBrand} className='flex justify-between flex-wrap'> 
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Name
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"name",value:e.target.value}))}} value={formValue?.name} type="text" className="grow" placeholder="Enter Your Name" />
            </label>  

            <div className='mt-[30px] w-[47%]'>
            <button className="btn btn-primary w-full text-white">{id?'Update Brand':'Create New Brand'}</button>
            </div>
            </form>
        </div>
    );
};

export default BrandCreateUpdate;