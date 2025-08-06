import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const BrandList = lazy(()=>import("../Components/BrandList"))
const ExpenseListPage = () => {
    return (
        <div>
        <Suspense fallback={<Loader></Loader>}>
         <BrandList></BrandList>
        </Suspense>
        </div>
    );
};

export default ExpenseListPage;