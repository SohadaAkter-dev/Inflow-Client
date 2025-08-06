import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader'; 
const CustomerList = lazy(()=>import("../Components/CustomerList"))
const CustomerListPage = () => {
    return (
        <div>
        <Suspense fallback={<Loader></Loader>}>
             <CustomerList></CustomerList>
        </Suspense>
    </div>
    );
};

export default CustomerListPage;