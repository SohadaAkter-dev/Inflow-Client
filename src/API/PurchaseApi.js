import axios from "axios";
import { getAuthToken } from "../helper/SessionHelper";
import { BASE_URL } from "../helper/config";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from "react-toastify";
import { store } from "../store/store";
import { clearAllSessions } from "../helper/SessionHelper";
import { setPurchase,setTotal,setFormValues,resetFromValues,setSupplierDropdown,setProductDropdown,setSelectProductItems,removeSelectProductItems } from "../Slices/PurchaseSlice"; 

const AxiosHeader = {headers:{"token":getAuthToken()}}
// product dropdown start
export async function productDropDownApi (){
    try{
        let url = BASE_URL + "/product-dropdown";
        let result = await axios.get(url,AxiosHeader) 
        if(result.status===200 && result.data['status']==="success"){
         if(result.data.data.length>0){
            store.dispatch(setProductDropdown(result.data.data))
         }
         else{
            store.dispatch(setProductDropdown([]))
            toast.error("No brand found")
         }
        } 
        else{
            toast.error("Something went wrong,try again"); 

        }
    }
    catch(error){
        toast.error("Something Went Wrong") 
        // clearAllSessions();
        return false;
    }
}
// supplier dropdown start
export async function supplierDropDownApi (){
    try{
        let url = BASE_URL + "/supplier-dropdown";
        let result = await axios.get(url,AxiosHeader) 
        if(result.status===200 && result.data['status']==="success"){
         if(result.data.data.length>0){
            store.dispatch(setSupplierDropdown(result.data.data))
         }
         else{
            store.dispatch(setSupplierDropdown([]))
            toast.error("No brand found")
         }
        } 
        else{
            toast.error("Something went wrong,try again"); 

        }
    }
    catch(error){
        toast.error("Something Went Wrong") 
        // clearAllSessions();
        return false;
    }
}
// create purchase api
export async function PurchaseCreateApi (parentBody,childBody){
    try{
        let postBody={
            parent: parentBody,
            childs :childBody
        }
        let url = BASE_URL + "/create-purchase"; 
        let result = await axios.post(url,postBody,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){ 
            return true
        } 
        else{
            toast.error("Something went wrong,try again");
            return false;

        }
    }
    catch{
        toast.error("Something Went Wrong") 
        clearAllSessions();
        return false;
    }
}

// Customer details

export async function DetailsBrand(id){
    try{
        let url = BASE_URL + `/brand-details/${id}`;
        let result = await axios.get(url,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){
            let value = result.data.data[0]
            Object.entries(value).forEach(([key,value])=>{
                store.dispatch(setFormValues({name:key,value}));
            });
            return true
        }
        else{
            toast.error("something went wrong")
            return false
        }
    }
    catch(error){
        toast.error("Something went wrong")
        clearAllSessions();
        return false
    }
}

// purchase list

export async function ListPurchaseApi(pageNumber,perPage,searchKeyword)
{
    let url = BASE_URL +`/purchase-list/${pageNumber}/${perPage}/${searchKeyword}`
    try{ 
        let result = await axios.get(url,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){ 
            if(result.data.data[0]?.data.length>0){
                store.dispatch(setPurchase(result.data.data[0].data))
                store.dispatch(setTotal(result.data.data[0].total))
            }
            else{
                store.dispatch(setPurchase([]))
                store.dispatch(setTotal((0)))
                toast.error("No data found")
            }
        }
        else{
            toast.error("something went wrong")
            return false
        }
    }
    catch(error){
        toast.error("Something went wrong")
        clearAllSessions();
        return false
    }
}

// delete customer

export async function DeletePurchaseApi(id){
    try{
        let url = BASE_URL + `/purchase-delete/${id}`;
        let result = await axios.get(url,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){
            toast.success("Delete Successfully")
            return true
        }
        if(result.status===200 && result.data.status==="associate"){
            toast.error(result.data.data)
            return false
        }
        else{
            toast.error("something went wrong")
            return false
        }
    }
    catch(error){
        toast.error("Something went wrong")
        clearAllSessions();
        return false
    }
}
