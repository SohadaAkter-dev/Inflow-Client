import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const ExpenseTypeList = lazy(()=>import("../Components/ExpenseTypeList"))
const ExpenseTypeListPage = () => {
    return (
        <div>
        <Suspense fallback={<Loader></Loader>}>
        <ExpenseTypeList></ExpenseTypeList>
        </Suspense>
        </div>
    );
};

export default ExpenseTypeListPage;