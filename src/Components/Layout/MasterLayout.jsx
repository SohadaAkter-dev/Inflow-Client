import React from 'react';
import { Link, NavLink, Outlet } from 
'react-router-dom';
import { MdReportProblem, MdSpaceDashboard } from "react-icons/md";
import { FaBox, FaCartPlus, FaUsers } from 'react-icons/fa';
import { IoCreateOutline } from "react-icons/io5";
import { CiCircleList } from "react-icons/ci";
import { TbTruckDelivery } from "react-icons/tb";
import { FaBagShopping, FaCircleDollarToSlot } from "react-icons/fa6";
import { BsBagX, BsGraphUpArrow } from "react-icons/bs";
import Loader from '../Loader';

const MasterLayout = () => {
    const sideBarItems =[
        {
            title:"Dashboard",
            icon: <MdSpaceDashboard className='text-2xl'/>,
            path:"/",
            subMenu:[],
        },
        {
            title:"Customer",
            icon: <FaUsers className='text-2xl'/>,
            path:"/customer",
            subMenu:[
            {
             title:"Create Customer",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/customer-create-update"
            },
            {
             title:"Customer List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/customer-list"
            },
            ],
        },
        {
            title:"Supplier",
            icon: <TbTruckDelivery className='text-2xl'/>,
            path:"/supplier",
            subMenu:[
            {
             title:"Create Supplier",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/supplier-create-update"
            },
            {
             title:"Supplier List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/supplier-list"
            },
            ],
        },
        {
            title:"Expense",
            icon: <FaCircleDollarToSlot className='text-2xl'/>,
            path:"/expense",
            subMenu:[
            {
             title:"Create Expense Type",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/expense-type-create-update"
            },
            {
             title:"Expense Type List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/expense-type-list"
            },
            {
             title:"Create Expense",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/expense-create-update"
            },
            {
             title:"Expense List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/expense-list"
            },
            ],
        },

        {
            title:"Product",
            icon: <FaBox className='text-2xl'/>,
            path:"/product",
            subMenu:[
            {
             title:"Create Brand",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/brand-create-update"
            },
            {
             title:"Brand List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/brand-list"
            },
            {
             title:"Create Category",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/category-create-update"
            },
            {
             title:"Category List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/category-list"
            },
            {
             title:"Create Product",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/product-create-update"
            },
            {
             title:"Product List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/product-list"
            },
            ],
        },
        {
            title:"Purchase",
            icon: <FaBagShopping className='text-2xl'/>,
            path:"/purchase",
            subMenu:[
            {
             title:"Create Purchase",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/purchase-create-update"
            },
            {
             title:"Purchase List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/purchase-list"
            },
            ],
        },
        {
            title:"Sale",
            icon: <FaCartPlus className='text-2xl'/>,
            path:"/sale",
            subMenu:[
            {
             title:"Create Sale",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/sales-create-update"
            },
            {
             title:"Sale List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/sales-list"
            },
            ],
        },
        {
            title:"Return",
            icon: <BsBagX className='text-2xl'/>,
            path:"/return",
            subMenu:[
            {
             title:"Create Return",
             icon: <IoCreateOutline className='text-lg'/>,
             path:"/return-create-update"
            },
            {
             title:"Return List",
             icon: <CiCircleList className='text-lg'/>,
             path:"/return-list"
            },
            ],
        },
        {
            title:"Report",
            icon: <BsGraphUpArrow className='text-2xl'/>,
            path:"/report",
            subMenu:[
            {
             title:"Sale Report",
             icon: <MdReportProblem className='text-lg'/>,
             path:"/sale-report"
            }, 
            {
             title:"Return Report",
             icon: <MdReportProblem className='text-lg'/>,
             path:"/return-report"
            }, 
            {
             title:"Purchase Report",
             icon: <MdReportProblem className='text-lg'/>,
             path:"/purchase-report"
            }, 
            {
             title:"Expense Report",
             icon: <MdReportProblem className='text-lg'/>,
             path:"/expense-report"
            }, 
            ],
        },
    ]
    return (
        <div>
         <div className='min-h-screen flex justify-between pt-[20px] px-[20px]'>
        <div className='w-[24%] pb-[20px]'>
        <div className='p-5 bg-purple-500 rounded-[50px] h-full'>
        <h1 className='text-4xl text-white text-center font-bold mb-5'>LOGO</h1> 
        {
            sideBarItems.map((item,i)=>{
                return(
                 item.subMenu.length> 0 ?
                 <div key={i} className="collapse  collapse-arrow mb-[-15px]">
                 <input type="checkbox" />
                 <div className="collapse-title text-white text-lg font-medium flex items-center gap-3 text-lg ">{item.icon}{item.title}</div>
                 <div className="collapse-content pl-[35px]">
                 {
                    item.subMenu.map((item,i)=>{
                     return(
                        <NavLink key={i} to={item.path} className={({isActive})=>isActive?"flex items-center gap-3 text-lg mb-2 font-medium":"text-white flex items-center gap-3 text-lg mb-2"}>{item.icon}{item.title}</NavLink>
                     )
                    })
                 }
                 </div>
                 </div> 
                 :
                 <NavLink key={i} to={item.path} className={({isActive})=>isActive?"flex items-center gap-3 text-lg mb-2 font-bold ml-[15px]":"text-white flex items-center gap-3 text-lg mb-2 font-bold ml-[15px]"}>{item.icon}{item.title}</NavLink>
                )
            })
        }
        </div>
        </div>
        {/* Right side */}
        <div className='w-[74%] p-5'>
        <div className='flex justify-between items-center'>
            <h1 className='text-4xl text-purple-500 font-bold'>InFlow</h1> 
            <div className='h-[100px] w-[100px] overflow-hidden rounded-full'>
                <img className='w-full h-full object-cover' src="https://wallpapers.com/images/hd/profile-picture-f67r1m9y562wdtin.jpg" alt="" />
            </div>
        </div>
        <Outlet></Outlet>  
        </div>
         </div>
        </div> 
    );
};

export default MasterLayout;