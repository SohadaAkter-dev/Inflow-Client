import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const SupplierCreateUpdate = lazy(()=>import("../Components/SupplierCreateUpdate"))
const SupplierCreateUpdatePage = () => {
    return (
        <div>
            <Suspense fallback={<Loader></Loader>}>
            <SupplierCreateUpdate></SupplierCreateUpdate>
        </Suspense>
        </div>
    );
};

export default SupplierCreateUpdatePage;