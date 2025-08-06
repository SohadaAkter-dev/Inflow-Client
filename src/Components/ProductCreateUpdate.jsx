import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { store } from '../store/store'
import { setFormValues } from '../Slices/ProductSlice' 
import { useNavigate, useParams } from 'react-router-dom';
import { BrandDropdownApi, CategoryDropdownApi, CreateAndUpdateProductApi, DetailsProduct } from '../API/ProductApi';
import { resetFromValues } from '../Slices/ProductSlice';
import { FaTimes } from "react-icons/fa";
 
const ProductCreateUpdate = () => {
    let[loading,setLoading] = useState(false)
    let[initialImages,setinitialImages] = useState([]);
    let[imagePreview,setimagePreview] = useState([])
    let[newImages,setnewImages] = useState([])
    let[fileInputKey,setfileInputKey] = useState(Date.now());
    const navigate = useNavigate()
    const {id} = useParams()
    console.log(id) 

    useEffect(()=>{
        (async()=>{
        await BrandDropdownApi()
        await CategoryDropdownApi()
        if(id){
        const success = await DetailsProduct(id);
        if(success){
        const currentImages = store.getState().product.formValues.images || [];
        setinitialImages(currentImages);
        setimagePreview(currentImages.map(img=>{typeof img ==='string'? img: URL.createObjectURL(img)}))
        }
        }
        else{
        store.dispatch(resetFromValues());
        setfileInputKey(Date.now());
        setnewImages([]);
        setimagePreview([]);
        }
        })();

        // cleanup funtion to clear image preview when component unmounts
        return ()=>{
            setimagePreview([]);
            store.dispatch(setFormValues({name:'images',value:[]}));
        }
    },[id])

    const formValue = useSelector((state)=> state.product.formValues) 
    const brandDropDown = useSelector((state)=> state.product.brandDropdown) 
    const CategoryDropDown = useSelector((state)=> state.product.categoryDropdown)
    console.log(formValue,brandDropDown,CategoryDropDown)
    
    
    const handleCreateProduct= async(e)=>{
        e.preventDefault()
        if(formValue.name && formValue.unit && formValue.details && formValue.brandId &&formValue.categoryId){
        console.log(formValue)
        setLoading(true);
        
        const formData = new FormData();
        formData.append("name",formValue.name);
        formData.append("unit",formValue.unit);
        formData.append("details",formValue.details);
        formData.append("brandId",formValue.brandId);
        formData.append("categoryId",formValue.categoryId);

        // Add new images to formdata
        newImages.forEach(image =>{
            formData.append("images",image)
        });
            let result = await CreateAndUpdateProductApi(formData,id)
            if(result){
                setLoading(false)
                navigate('/product-list')
            }
        }
            else{
                setLoading(false)
                if(!formValue.name) toast.error("Please enter product name")
                if(!formValue.unit) toast.error("Please enter product unite")
                if(!formValue.details) toast.error("Please enter product details")
                if(!formValue.brandId) toast.error("Please enter product brand")
                if(!formValue.categoryId) toast.error("Please enter product category")
            }
        }  

    const handleImageChange = (e)=>{
        const files = Array.from(e.target.files);
        const imagePreviewArray = files.map(file=> URL.createObjectURL(file));
        setimagePreview(imagePreviewArray);
    }
    const handleRemoveImage = (index)=>{
        const newImagePreview = imagePreview.filter((_,i)=>i !==index)
        setimagePreview(newImagePreview)
        const newFiles = newImages.filter((_,i)=>i !==index);
        setnewImages(newFiles)
    };
    return (
        <div>
            <h1 className='text-3xl text-black font-bold mb-5'>{id?'Update Product':'Create New Product'}</h1>
            <form onSubmit={handleCreateProduct} className='flex justify-between flex-wrap'>
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Name
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"name",value:e.target.value}))}}  value={formValue?.name} type="text" className="grow" placeholder="Enter Your Name" />
            </label>
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Unit
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"unit",value:e.target.value}))}} value={formValue?.unit} type="text" className="grow" placeholder="Enter Your unit" />
            </label>  
            <label className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500">
            Details
            <input onChange={(e)=>{store.dispatch(setFormValues({name:"details",value:e.target.value}))}} value={formValue?.details} type="text" className="grow" placeholder="Enter Your details" />
            </label>
            <div className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500"> 
            <select onChange={(e)=>{store
            .dispatch(setFormValues({name:'brandId',value:e.target.value}))}} value={formValue?.brandId} className="select select-primary w-full ">
            <option value={''}>Select Brand</option> 
            {
                brandDropDown?.map((type)=><option key={type._id} value={type._id}>{type.name}</option>)
            }
            </select>
            </div> 
            <div className="input input-bordered input-primary flex items-center gap-2 mt-[30px] w-[47%] text-lg font-medium text-purple-500"> 
            <select onChange={(e)=>{store
            .dispatch(setFormValues({name:'categoryId',value:e.target.value}))}} value={formValue?.categoryId} className="select select-primary w-full ">
            <option value={''}>Select Category</option> 
            {
                CategoryDropDown?.map((type)=><option key={type._id} value={type._id}>{type.name}</option>)
            }
            </select>
            </div>  
            {/* image upload */}
            <div className='form-control w-[47%] mt-[]30px'>
                <label className='label'>
                <span className='label-text-alt text-lg font-medium text-purple-500'>Upload Images</span>
                </label>
                <input type="file" key={fileInputKey} multiple onChange={handleImageChange} className='input input-primary w-full' />
            </div>
            {/* image preview */}
            <div className='w-[47%] mt-[30px] flex flex-wrap'>
            {imagePreview.map((src,index)=>(
            <div key={index}className='w-[48%]m-[1%] relative'>
            <img src={src} alt={`Preview ${index}`} className='w-full h-auto' />
            <button type='button' onClick={handleRemoveImage(index)} className='absolute top-0 right-0 bg-red-500 text-white rounded-full p-1'><FaTimes/></button>
            </div>
            ))}
            </div>
            <div className='mt-[30px] w-[47%] mx-auto'>
            <button className="btn btn-primary w-full text-white">{id?'Update Product':'Create New Product'}</button>
            </div>
            </form>
        </div>
    );
};

export default ProductCreateUpdate;