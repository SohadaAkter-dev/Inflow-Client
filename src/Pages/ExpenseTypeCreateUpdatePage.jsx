import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const ExpenseTypeCreateUpdate = lazy(()=>import("../Components/ExpenseTypeCreateUpdate"))
const ExpenseTypeCreateUpdatePage = () => {
    return (
        <div>
        <Suspense fallback={<Loader></Loader>}>
         <ExpenseTypeCreateUpdate></ExpenseTypeCreateUpdate>
    </Suspense>
    </div>
    );
};

export default ExpenseTypeCreateUpdatePage;