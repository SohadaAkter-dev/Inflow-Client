import axios from "axios";
import { getAuthToken } from "../helper/SessionHelper";
import { BASE_URL } from "../helper/config";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from "react-toastify";
import { store } from "../store/store";
import { clearAllSessions } from "../helper/SessionHelper";
import { resetFromValues, setExpenseTypeList, setFormValues, setTotal } from "../Slices/ExpenseTypeSlice";  

const AxiosHeader = {headers:{"token":getAuthToken()}}

// create and update customer api
export async function CreateAndUpdateExpenseTypeApi (postBody,id){
    try{
        let url = BASE_URL + "/create-expense-type";
        if(id){
            url = BASE_URL + `/expense-type-update/${id}`;
        }
        let result = await axios.post(url,postBody,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){
            toast.success(`${id?"Update":"Create"}Successfully`)
            store.dispatch(resetFromValues())
            return true
        }
        else if(result.status===200 && result.data.status==="fail"){
            if(result.data.data.keyPattern.phone===1){
                toast.error("Phone Already Exist");
                return false;
            }
        }
        else{
            toast.error("Something went wrong,try again");
            return false;

        }
    }
    catch(error){
        toast.error("Something Went Wrong") 
        clearAllSessions();
        return false;
    }
}

// Customer details

export async function DetailsExpenseType(id){
    try{
        let url = BASE_URL + `/expense-type-details/${id}`;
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

export async function ExpenseTypeListApi(pageNumber,perPage,searchKeyword)
{
    let url = BASE_URL +`/expense-type-list/${pageNumber}/${perPage}/${searchKeyword}`
    try{ 
        let result = await axios.get(url,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){ 
            if(result.data.data[0]?.data.length>0){
                store.dispatch(setExpenseTypeList(result.data.data[0].data))
                store.dispatch(setTotal(result.data.data[0].total))
            }
            else{
                store.dispatch(setExpenseTypeList([]))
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

export async function ExpenseTypeDeleteApi(id){
    try{
        let url = BASE_URL + `/expense-type-delete/${id}`;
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
        // clearAllSessions();
        return false
    }
}
