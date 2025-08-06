import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const PurchaseList = lazy(()=>import("../Components/PurchaseList"))
const ExpenseTypeListPage = () => {
    return (
        <div>
        <Suspense fallback={<Loader></Loader>}>
         <PurchaseList></PurchaseList>
        </Suspense>
        </div>
    );
};

export default ExpenseTypeListPage;