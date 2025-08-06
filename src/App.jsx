import { createBrowserRouter } from 'react-router-dom'
import './App.css'
import { RouterProvider } from 'react-router'
import Registration from './Pages/Users/Registration'
import Login from './Pages/Users/Login'
import ForgotPassword from './Pages/Users/ForgotPassword'
import OtpVerify from './Pages/Users/OtpVerify'
import NewPassword from './Pages/Users/NewPassword'
import { getAuthToken } from './helper/SessionHelper'
import MasterLayout from './Components/Layout/MasterLayout'
import CustomerCreateUpdatePage from './Pages/CustomerCreateUpdatePage' 
import CustomerListPage from './Pages/CustomerListPage'
import SupplierCreateUpdatePage from './Pages/SupplierCreateUpdatePage'
import SupplierList from './Components/SupplierList'
import ExpenseTypeCreateUpdatePage from './Pages/ExpenseTypeCreateUpdatePage'
import ExpenseTypeListPage from './Pages/ExpenseTypeListPage'
import ExpenseCreateUpdatePage from './Pages/ExpenseCreateUpdatePage'
import ExpenseListPage from './Pages/ExpenseListPage'
import BrandCreateUpdatePage from './Pages/BrandCreateUpdatePage'
import BrandList from './Components/BrandList'
import CategoryCreateUpdatePage from './Pages/CategoryCreateUpdatePage'
import CategoryListPage from './Pages/CategoryListPage'
import ProductCreateUpdatePage from './Pages/ProductCreateUpdatePage'
import ProductListPage from './Pages/ProductListPage'
import PurchasePage from './Pages/PurchasePage'

function App() { 
  const authenticRoutes = getAuthToken()?
  [
    {
      path:"/",
      element:<MasterLayout></MasterLayout>,
      children:[
      { 
        path:"/",
        element:<h1>Dashboard</h1>
      },
      { 
        path:"/profile",
        element:<h1>Profile</h1>
      },
      { 
        path:"/customer-create-update",
        element: <CustomerCreateUpdatePage/>
      },
      { 
        path:"/customer-create-update/:id", 
        element: <CustomerCreateUpdatePage/>
      }, 
      { 
        path:"/customer-list",
        element: <CustomerListPage></CustomerListPage>
      },
      { 
        path:"/supplier-create-update",
        element: <SupplierCreateUpdatePage></SupplierCreateUpdatePage>
      },
      { 
        path:"/supplier-create-update/:id",
        element: <SupplierCreateUpdatePage></SupplierCreateUpdatePage> 
      }, 
      { 
        path:"/supplier-list",
        element: <SupplierList></SupplierList>
      },
      { 
        path:"/expense-type-create-update",
        element: <ExpenseTypeCreateUpdatePage></ExpenseTypeCreateUpdatePage>
      },
      { 
        path:"/expense-type-create-update/:id",
        element: <ExpenseTypeCreateUpdatePage></ExpenseTypeCreateUpdatePage> 
      }, 
      { 
        path:"/expense-type-list",
        element: <ExpenseTypeListPage></ExpenseTypeListPage>
      },
      { 
        path:"/expense-create-update",
        element:<ExpenseCreateUpdatePage></ExpenseCreateUpdatePage>
      },
      { 
        path:"/expense-create-update/:id",
        element:<ExpenseCreateUpdatePage></ExpenseCreateUpdatePage> 
      }, 
      { 
        path:"/expense-list",
        element: <ExpenseListPage></ExpenseListPage>
      }, 
      { 
        path:"/brand-create-update",
        element: <BrandCreateUpdatePage></BrandCreateUpdatePage>
      },
      { 
        path:"/brand-create-update/:id", 
        element: <BrandCreateUpdatePage></BrandCreateUpdatePage>
      }, 
      { 
        path:"/brand-list",
        element:<BrandList></BrandList>
      }, 
      { 
        path:"/category-create-update",
        element: <CategoryCreateUpdatePage></CategoryCreateUpdatePage>
      },
      { 
        path:"/category-create-update/:id",
        element: <CategoryCreateUpdatePage></CategoryCreateUpdatePage> 
      }, 
      { 
        path:"/category-list",
        element: <CategoryListPage></CategoryListPage>
      }, 
      { 
        path:"/product-create-update",
        element: <ProductCreateUpdatePage></ProductCreateUpdatePage>
      },
      { 
        path:"/product-create-update/:id",
        element: <ProductCreateUpdatePage></ProductCreateUpdatePage> 
      }, 
      { 
        path:"/product-list",
        element: <ProductListPage></ProductListPage>
      },
      { 
        path:"/purchase-create-update",
        element:<PurchasePage></PurchasePage>
      },
      { 
        path:"/purchase-list",
        element:<h1>purchase-list</h1>
      },  
      { 
        path:"/sales-create-update",
        element:<h1>create-sales</h1>
      },
      { 
        path:"/sales-list",
        element:<h1>sales-list</h1>
      }, 
      { 
        path:"/return-create-update",
        element:<h1>create-return</h1>
      },
      { 
        path:"/return-list",
        element:<h1>return-list</h1>
      }, 
      { 
        path:"/sale-report",
        element:<h1>sales-report</h1>
      },
      { 
        path:"/return-report",
        element:<h1>return-report</h1>
      },
      { 
        path:"/purchase-report",
        element:<h1>purchase-report</h1>
      },
      { 
        path:"/expense-report",
        element:<h1>expense-report</h1>
      },
      { 
        path:"/expense-summary",
        element:<h1>expense-summary</h1>
      },
      { 
        path:"/purchase-summary",
        element:<h1>purchase-summary</h1>
      },
      { 
        path:"/return-summary",
        element:<h1>return-summary</h1>
      },
      { 
        path:"/sales-summary",
        element:<h1>sales-summary</h1>
      }, 
      { 
        path:"*",
        element:<h1>Not Found</h1>
      },
      
      ]
    }
  ]
  :
   [
    {
      path:"/login",
      element: <Login></Login>
    },
    {
      path:"/registration",
      element:<Registration></Registration>
    },
    {
      path:"/forgot-password",
      element: <ForgotPassword></ForgotPassword>
    },
    {
      path:"/otp-verify",
      element: <OtpVerify></OtpVerify>
    },
    {
      path:"/reset-password",
      element: <NewPassword></NewPassword>
    },
  ]
  const router = createBrowserRouter(authenticRoutes)
  return (
    <>
     <RouterProvider router={router} />
    </>
  )
}
// https://inflow-1zx5.onrender.com
export default App
