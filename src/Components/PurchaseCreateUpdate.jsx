import React from 'react';
import { useEffect } from 'react';
import { PurchaseCreateApi, productDropDownApi, supplierDropDownApi } from '../API/PurchaseApi';
import {useNavigate} from "react-router-dom";
import {useSelector} from "react-redux";
import { toast } from 'react-toastify';
import { setPurchase,setTotal,setFormValues,resetFromValues,setSupplierDropdown,setProductDropdown,setSelectProductItems,removeSelectProductItems } from "../Slices/PurchaseSlice"; 
import { useState } from 'react';
import { store } from '../store/store';

const PurchaseCreateUpdate = () => {

    // Fetch product and supplier data on component mount
    useEffect(()=>{
        productDropDownApi();
        supplierDropDownApi();
    },[]);
    const navigate = useNavigate()

    // Get product and supplier data from redux store
    const productDropDown = useSelector(state=>  state.purchase.productDropDown)
    const supplierDropDown = useSelector(state=>  state.supplier.supplierDropDown)

    //get from values and selected product sata items from redux store
    const parentBody = useSelector(state=> state.purchase.formValues)
    const childBody = useSelector(state=> state.purchase.selectProductItems)

    //local state for product details
    const [productId,setProductId] = useState("");
    const [quantity,setQuantity] = useState("");
    const [price,setPrice] = useState("");

    //calculate and update grand total whenever childBody or parentBody costs charge
    useEffect(()=>{
        let total = 0;
        for (let item of childBody){
            total += item.total
        }
        store.dispatch(setFormValues({name:"grandTotal",value:total + parentBody.vatTax + parentBody.shippingCost + parentBody.otherCost - parentBody.discount}));
    },[childBody,parentBody.discount,parentBody.vatTax,parentBody.shippingCost,parentBody.otherCost]);

    //handle adding a product to the cart
    const handleAddToCart = ()=>{
        if(productId && quantity && price){
            let selectProduct = productDropDown.find(product=> product._id === productId);
            if(selectProduct){
                let item = {
                    productId: productId,
                    productName: selectProduct.name,
                    quantity: quantity,
                    total: quantity * price
                };
                store.dispatch(setSelectProductItems(item));
                //clear inputs after adding to cart
                setProductId("");
                setQuantity("");
                setPrice("");
            }
            else{
                toast.error("invalid product selected");
            }
        }
        else{
            toast.error("Please all the fields");
        }
    }
    //Handle removing a product from the cart
    const removeCartProduct = (index)=>{
        store.dispatch(removeSelectProductItems(index));
    }
    //Hanle creatung a purchase
    const handleCreatePurchase = async()=>{
        //validate child body
        if(childBody.length ===0){
            toast.error("please add product");
        }
        //validate parent body fields
        if(!parentBody.supplierId){
            toast.error("please Select supplier");
        }
        if(!parentBody.discount){
            toast.error("please Select Discount");
        }
        if(!parentBody.vatTax){
            toast.error("please Select VatTax");
        }
        if(!parentBody.shippingCost){
            toast.error("please Select ShippingCost");
        }
        if(!parentBody.otherCost){
            toast.error("please Select othercost");
        }
        if(!parentBody.grandCost){
            toast.error("please Select grandcost");
        }
        if(!parentBody.details){
            toast.error("please Select Note");
        }

        //create purchase Api call
        let result = await PurchaseCreateApi(parentBody,childBody);
        if(result){
            toast.success("Create Successfully")
            navigate("/purchase-list")
            //react form and selected products after successfull purchase
            store.dispatch(resetFromValues())
        }
        else{
            toast.error("something went wrong")
        }
    }

    return (
        <div className='mt-2'>
        <div className='flex flex-col-reverse md:flex-row px-5 flex-wrap justify-between'>
        {/* Left section start */}
        <div className='w-full md:w-[25%]'>
            <h1 className='text-3xl font-bold text-purple-500 mb-2'>Create Purchase</h1>
            {/* supplier selection */}
            <label className='form-control w-full mb-2'>
                <div className='label'><span className='text-base font-medium text-purple-500 mb-[40px]'>Supplier</span></div>
                <select onChange={(e)=>store
                .dispatch(setFormValues({name:"supplierId",value: e.target.value}))} className='select select-primary h-[40px] !min-h-[40px] w-full'>
                    <option value="">Select Supplier</option>
                    {supplierDropDown && supplierDropDown.map((item,index)=>(
                        <option value={item._id} key={index}>{item.supplierName}</option>
                    ))}
                </select>
            </label>
        </div>
        </div>
        </div>
    );
};

export default PurchaseCreateUpdate;