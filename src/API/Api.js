import { toast } from "react-toastify"; 
import { BASE_URL } from "../helper/config";
import axios from "axios";
import { setAuthToken, setEmail, setOTP, setUserDetails } from "../helper/SessionHelper";

// Registration

export async function RegistrationRequest(firstName,lastName,email,password,photo){
    try{
        let url =  BASE_URL+"/registration";
        let postBody ={
        firstName:firstName,
        lastName:lastName,
        email:email,
        password:password,
        photo:photo
        };
        let response = await axios.post(url,postBody);
        if(response.status===200){
            if(response.data.status==="fail"){
            if(response.data.data.keyPattern.email===1){
            toast.error("Email already in exists")
            return false;
        }
        else{
            toast.error("something went wrong")
            return false;
        }
    }
    else{
        toast.success("Registration Successful")
        return true;
        }
        }
    else{
    toast.error("something went wrong")
    }
    }
    catch(error){
        toast.error("something went wrong")
    }
}

// Login
export async function LoginRequest(email,password){
    try{
        let url =  BASE_URL+"/login";
        let postBody ={ 
        email:email,
        password:password
        };
        let response = await axios.post(url,postBody);
        if(response.status===200){
            if(response.data.status==="fail"){
            if(response.data.data ==="Invalid password"){
            toast.error("Invalid password")
            return {message:"Invalid password"};
        }
        else if(response.data.data ==="User not found"){
            toast.error("User not found")
            return {message:"User not found"};
        }
        else{
            toast.error("something went wrong")
            return false;
        }
    }
    else{
        setAuthToken(response.data.token);
        setUserDetails(response.data.data)
        toast.success("Login Successful")
        return true;
        }
        }
    else{
    toast.error("something went wrong")
    }
    }
    catch(error){
        toast.error("something went wrong")
    }
}

// email verify

export async function VerifyEmailRequest(email){
    try{
        let url = BASE_URL+`/email-verify/${email}`;
        let response = await axios.get(url)
        if(response.status===200){
            if(response.data.status==="fail"){
            return false;
            }
        else{
            toast.success("OTP sent successfully")
            setEmail(email)
            return true
        }
    } 
    else{
      toast.error("something went wrong")
      return false
    }
      }
    catch(error){ 
      toast.error("Something went wrong. Please try again later.") 
  }
}

// OTP verify
export async function OTPverifyRequest(email,otp){
    try{
        let url = BASE_URL+`/otp-verify/${email}/${otp}`;
        let response = await axios.get(url)  
      if(response.status===200){
        if(response.data.status==="fail"){
          toast.error("Wrong OTP")
          return false
        }
        else{
          toast.success("OTP verified seccessfully")
          setOTP(otp)
          return true
        }
      }
      else{
        toast.error("something went wrong")
      } 
    }
    catch(error) { 
      toast.error("Something went wrong. Please try again later."); 
  }
  }

// New password

export function resetPasswordRequest(email,otp,password){
    const url = `${BASE_URL}/reset-password`
    let postBody ={
      email:email,
      otp:otp,
      password:password
    }
    return axios.post(url,postBody)
    .then((response)=>{
      if(response.status===200){
        return true
      }
    })
    .catch((error)=>{
      toast.error("something went wrong")
    })
  }

 