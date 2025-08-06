import { useEffect, useState } from "react";
import { IoCreate } from "react-icons/io5";
import { Link } from "react-router-dom";
import {ProductListApi} from '../API/ProductApi'
import { deleteAlert } from "../helper/AlertHelper";
import { ProductDeleteApi } from '../API/ProductApi';
import { useSelector } from "react-redux";
import moment from "moment/moment";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css';

const ProductList = () => {
    let [searchKeyword,setSearchKeyword] = useState("null");
    let[perPage,setPerPage] = useState(5);

    useEffect(()=>{
        ProductListApi(1,perPage,searchKeyword)
    },[])

    const allProduct = useSelector((state)=> state.product.products)
    console.log(allProduct)
    const total = useSelector((state)=>state.product.list[0]?.count);
    console.log(total)
    
    // pagination start
    // handle change page
    const[currentPage,setCurrentPage] = useState(1);
    const handlePageChange = (pageNumber)=>{
        setCurrentPage(pageNumber);
        ListCustomerApi(pageNumber,perPage,searchKeyword)
    };

    // handle per page
    const handlePerPage=(e)=>{
        setPerPage(parseInt(e.target.value))
        ProductListApi(1, e.target.value, searchKeyword)
    }

    // handle serach input
    const searchValue = (e)=>{
        setSearchKeyword(e.target.value)
        if((e.target.value).length===0){
            setSearchKeyword(null)
            ProductListApi(1,perPage,"0")
        }
    }

    // handle search
    const handleSearch=()=>{
        ProductListApi(1,perPage,searchKeyword)
    }

    // // pagination end

    // delete customer start
    const deleteProduct = async(id)=>{
        let result = await deleteAlert()
        if(result.isConfirmed){
            let result = await ProductDeleteApi(id)
            if(result===true){
                ProductListApi(1,perPage,searchKeyword)
            }
        }
    }
    // delete customer end


    return (
    <div>
    {/* header start */} 
    <div className='bg-purple-500 p-4 flex justify-between items-center mb-5 mt-3  '>
        <h1 className='text-xl font-medium text-white'>Product List</h1>
        <div className='flex gap-5 items-center'>
            <div>
                <select onChange={handlePerPage} className='select select-primary w-full max-w-x5'>
                    <option value="5">5 Per Page</option>
                    <option value="10">10 Per Page</option>
                    <option value="20">20 Per Page</option>
                    <option value="30">30 Per Page</option>
                </select>
            </div>
            <div className='w-[400px] flex gap-2'>
                <input onChange={searchValue}  type="text" placeholder='Type here' className='input input-bordered input-info w-full max-w-25' />
                <button onClick={handleSearch} className='btn btn-warning text-black'>Search</button>
            </div>

            </div>
            <div className=''>
                <Link to="/customer-create-update" className="btn btn-error text-white"  ><IoCreate></IoCreate> </Link>
        </div>
    </div>
    {/* header end */}

    {/* Table start */}
    <div className="overflow-x-auto">
        <table className="table-auto min-w-full divide-y divide-gray-300 border border-gray-200">
            <thead className="bg-gray-50">
                <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">no</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Image</th>
                    <th className="px-6 py-3  text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Brand</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Unit</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Details</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Action</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {allProduct.map((product,index)=>(
                    <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{currentPage*perPage- perPage+ index +1}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{product.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{product.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{product.brandId}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{product.categoryId}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{product.unit}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{product.details}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{moment(product.createdDate).format("DD-MM-YYYY")}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                        <div className="flex gap-4 items-center">
                        <Link to={`/customer-create-update/${product._id}`}>
                            <FaEdit className="text-[22px] text-warning cursor-pointer"></FaEdit>
                        </Link>
                        <MdDeleteForever onClick={()=> deleteProduct(product._id)} className="text-[26px] text-error cursor-pointer" />
                        </div>
                    </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    {/* Table end */}

    {/* pagination start */}

    <div className="bg-purple-500 p-4 flex justify-between items-center mb-5 mt-3"> 
    <ResponsivePagination
      current={currentPage}
      total={Math.ceil(total/perPage)}
      onPageChange={handlePageChange}
    />
    </div>
    {/* pagination end */}
    </div>
    );
};

export default ProductList;