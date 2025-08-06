import axios from "axios";
import { getAuthToken } from "../helper/SessionHelper";
import { BASE_URL } from "../helper/config";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from "react-toastify";
import { store } from "../store/store";
import { clearAllSessions } from "../helper/SessionHelper";
import { resetFromValues,setBrandDropdown, setCategoryDropdown,  setProducts, setFormValues, setTotal } from "../Slices/ProductSlice";   

const AxiosHeader = {headers:{"token":getAuthToken()}}


// Expense type dropdown start
export async function BrandDropdownApi (){
    try{
        let url = BASE_URL + "/brand-dropdown";
        let result = await axios.get(url,AxiosHeader) 
        if(result.status===200 && result.data['status']==="success"){
         if(result.data.data.length>0){
            store.dispatch(setBrandDropdown(result.data.data))
         }
         else{
            store.dispatch(setBrandDropdown([]))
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
// Expense type dropdown start
export async function CategoryDropdownApi (){
    try{
        let url = BASE_URL + "/category-dropdown";
        let result = await axios.get(url,AxiosHeader) 
        if(result.status===200 && result.data['status']==="success"){
         if(result.data.data.length>0){
            store.dispatch(setCategoryDropdown(result.data.data))
         }
         else{
            store.dispatch(setCategoryDropdown([]))
            toast.error("No category found")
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
// Expense type dropdown end

// create and update customer api
export async function CreateAndUpdateProductApi (postBody,id){
    try{
        let url = BASE_URL + "/create-product";
        if(id){
            url = BASE_URL + `/product-update/${id}`;
        }
        let result = await axios.post(url,postBody,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){
            toast.success(`${id?"Update":"Create"}Successfully`)
            store.dispatch(resetFromValues())
            return true
        } 
        else{
            toast.error("Something went wrong,try again");
            return false;

        }
    }
    catch(error){
        toast.error("Something Went Wrong") 
        // clearAllSessions();
        return false;
    }
}

// Customer details

export async function DetailsProduct(id){
    try{
        let url = BASE_URL + `/product-details/${id}`;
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
        // clearAllSessions();
        return false
    }
} 

// customer list

export async function ProductListApi(pageNumber,perPage,searchKeyword)
{
    let url = BASE_URL +`/product-list/${pageNumber}/${perPage}/${searchKeyword}`
    try{ 
        let result = await axios.get(url,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){ 
            if(result.data.data[0]?.data.length>0){
                store.dispatch(setProducts(result.data.data[0].data))
                store.dispatch(setTotal(result.data.data[0].total))
            }
            else{
                store.dispatch(setProducts([]))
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

export async function ProductDeleteApi(id){
    try{
        let url = BASE_URL + `/product-delete/${id}`;
        let result = await axios.get(url,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){
            toast.success("Delete Successfully")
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
