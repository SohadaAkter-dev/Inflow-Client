import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; // Importing eye icons
import { Link, useNavigate } from 'react-router-dom'; // Use useNavigate for better navigation handling
import { LoginRequest } from '../../API/Api';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate(); // Using useNavigate for navigation instead of window.location
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false); // State for showing password
  const [isLoading, setIsLoading] = useState(false); // Loading state for button disable

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value); // Validate field on change
  };

  // Validate individual fields
  const validateField = (name, value) => {
    let error = '';

    switch (name) {
      case 'email':
        error = !/\S+@\S+\.\S+/.test(value) ? 'Email is invalid' : '';
        break;
      case 'password':
        error = value.length < 6 ? 'Password must be at least 6 characters' : '';
        break;
      default:
        break;
    }

    // Set errors directly for that field
    setErrors(prevErrors => ({ ...prevErrors, [name]: error }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    // Validate both fields before submission
    const emailError = !/\S+@\S+\.\S+/.test(email) ? 'Email is invalid' : '';
    const passwordError = password.length < 6 ? 'Password must be at least 6 characters' : '';

    // Set errors directly based on validation results
    setErrors({
      email: emailError,
      password: passwordError
    });

    // If no validation errors, proceed with API call
    if (!emailError && !passwordError) {
      setIsLoading(true); // Set loading state to true while making API request
      let result = await LoginRequest(email, password) 
      if (result === true) {
              setIsLoading(false); // Set loading to false after API response
              // navigate('/'); // Use navigate for routing without a page reload
              window.location.href ="/";
              toast.success('Login Successful'); 
            } else { 
            setIsLoading(false); // Set loading to false after API response
            if (result.message === 'User not found') { 
            emailError(result.message)
        } 
        else if (result.error === 'invalid password') { 
            passwordError(result.message) 
            }  
          }  
  }
};

  return (
    <div className="flex justify-center items-center h-screen w-full bg-primary bg-opacity-[.4]">
      <div>
        <h1 className="text-3xl text-center mb-4 text-primary font-bold">
          Welcome Back! Please <span className="text-secondary">Login</span>
        </h1>
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="text-red-500">{errors.email}</p>}
          </div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'} // Toggle type based on state
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
            <span
              className="absolute right-2 top-5 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)} // Toggle password visibility
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
            {errors.password && <p className="text-red-500">{errors.password}</p>}
          </div>
          <button className="mt-4" disabled={isLoading}>
            {isLoading ? 'Logging In...' : 'Login'}
          </button>
          <Link to="/registration" className="w-full p-2 my-2 rounded-md bg-secondary text-white block text-center">Sign Up </Link>
          <Link to="/forgot-password" className="w-full p-2 my-2 rounded-md bg-red-800 text-white block text-center">Forgot Password</Link>
        </form>
      </div>
    </div>
  );
};

export default Login;
