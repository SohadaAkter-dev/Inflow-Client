import axios from "axios";
import { getAuthToken } from "../helper/SessionHelper";
import { BASE_URL } from "../helper/config";
import { useDispatch, useSelector } from 'react-redux';
import { toast } from "react-toastify";
import { store } from "../store/store";
import { clearAllSessions } from "../helper/SessionHelper";
import { resetFromValues,  setExpenses, setFormValues, setTotal } from "../Slices/ExpenseSlice"; 
import { setDropdown } from "../Slices/ExpenseSlice"; 

const AxiosHeader = {headers:{"token":getAuthToken()}}


// Expense type dropdown start
export async function DropdownExpenseApi (){
    try{
        let url = BASE_URL + "/expense-type-dropdown";
        let result = await axios.get(url,AxiosHeader) 
        if(result.status===200 && result.data['status']==="success"){
         if(result.data.data.length>0){
            store.dispatch(setDropdown(result.data.data))
         }
         else{
            store.dispatch(setDropdown([]))
            toast.error("No expense type found")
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
export async function CreateAndUpdateExpenseApi (postBody,id){
    try{
        let url = BASE_URL + "/create-expense";
        if(id){
            url = BASE_URL + `/expense-update/${id}`;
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

export async function DetailsExpense(id){
    try{
        let url = BASE_URL + `/expense-details/${id}`;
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

export async function ExpenseListApi(pageNumber,perPage,searchKeyword)
{
    let url = BASE_URL +`/expense-list/${pageNumber}/${perPage}/${searchKeyword}`
    try{ 
        let result = await axios.get(url,AxiosHeader)
        if(result.status===200 && result.data.status==="success"){ 
            if(result.data.data[0]?.data.length>0){
                store.dispatch(setExpenses(result.data.data[0].data))
                store.dispatch(setTotal(result.data.data[0].total))
            }
            else{
                store.dispatch(setExpenses([]))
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

export async function ExpenseDeleteApi(id){
    try{
        let url = BASE_URL + `/expense-delete/${id}`;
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
