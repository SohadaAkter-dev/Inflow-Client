import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const SupplierList = lazy(()=>import("../Components/SupplierList"))
const SupplierListPage = () => {
    return (
        <div>
        <Suspense fallback={<Loader></Loader>}>
            <SupplierList></SupplierList>
        </Suspense>
        </div>
    );
};

export default SupplierListPage;