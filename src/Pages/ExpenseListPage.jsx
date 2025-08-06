import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const ExpenseList = lazy(()=>import("../Components/ExpenseList"))
const ExpenseListPage = () => {
    return (
        <div>
        <Suspense fallback={<Loader></Loader>}>
        <ExpenseList></ExpenseList>
        </Suspense>
        </div>
    );
};

export default ExpenseListPage;