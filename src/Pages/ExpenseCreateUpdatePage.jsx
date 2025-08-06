import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const ExpenseCreateUpdate = lazy(()=>import("../Components/ExpenseCreateUpdate"))
const ExpenseCreateUpdatePage = () => {
    return (
        <div>
        <Suspense fallback={<Loader></Loader>}>
          <ExpenseCreateUpdate></ExpenseCreateUpdate>
    </Suspense>
    </div>
    );
};

export default ExpenseCreateUpdatePage;