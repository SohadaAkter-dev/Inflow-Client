import { useEffect, useState } from "react";
import { IoCreate } from "react-icons/io5";
import { Link } from "react-router-dom"; 
import { deleteAlert } from "../helper/AlertHelper"; 
import { useSelector } from "react-redux";
import moment from "moment/moment";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic.css'; 
import { BrandListApi, brandDeleteApi } from "../API/BrandApi";

const BrandList = () => {
    let [searchKeyword,setSearchKeyword] = useState("null");
    let[perPage,setPerPage] = useState(5);

    useEffect(()=>{
        BrandListApi(1,perPage,searchKeyword)
    },[])

    const allBrand = useSelector((state)=> state.brand.brands)
    console.log(allBrand)
    const total = useSelector((state)=>state.brand.list[0]?.count);
    console.log(total)
    
    // pagination start
    // handle change page
    const[currentPage,setCurrentPage] = useState(1);
    const handlePageChange = (pageNumber)=>{
        setCurrentPage(pageNumber);
        BrandListApi(pageNumber,perPage,searchKeyword)
    };

    // handle per page
    const handlePerPage=(e)=>{
        setPerPage(parseInt(e.target.value))
        BrandListApi(1, e.target.value, searchKeyword)
    }

    // handle serach input
    const searchValue = (e)=>{
        setSearchKeyword(e.target.value)
        if((e.target.value).length===0){
            setSearchKeyword(null)
            BrandListApi(1,perPage,"0")
        }
    }

    // handle search
    const handleSearch=()=>{
        BrandListApi(1,perPage,searchKeyword)
    }

    // // pagination end

    // delete customer start
    const deleteBrand = async(id)=>{
        let result = await deleteAlert()
        if(result.isConfirmed){
            let result = await brandDeleteApi(id)
            if(result===true){
                BrandListApi(1,perPage,searchKeyword)
            }
        }
    }
    // delete customer end


    return (
    <div>
    {/* header start */} 
    <div className='bg-purple-500 p-4 flex justify-between items-center mb-5 mt-3  '>
        <h1 className='text-xl font-medium text-white'>Expense Type List</h1>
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
                <Link to="/brand-create-update" className="btn btn-error text-white"  ><IoCreate></IoCreate> </Link>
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
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Created Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-purple-500 uppercase tracking-wider">Action</th>
                </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
                {allBrand.map((brand,index)=>(
                    <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{currentPage*perPage- perPage+ index +1}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{brand.name}</td> 
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">{moment(brand.createDate).format("DD-MM-YYYY")}</td>
                    <td className="px-6 py-4 whitespace-nowrap border border-gray-200">
                        <div className="flex gap-4 items-center">
                        <Link to={`/brand-create-update/${brand._id}`}>
                            <FaEdit className="text-[22px] text-warning cursor-pointer"></FaEdit>
                        </Link>
                        <MdDeleteForever onClick={()=> deleteBrand(brand._id)} className="text-[26px] text-error cursor-pointer" />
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

export default BrandList;