import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const CustomerCreateUpdate = lazy(()=>import("../Components/CustomerCreateUpdate"))
const CustomerCreateUpdatePage = () => {
    return (
        <div>
            <Suspense fallback={<Loader></Loader>}>
                <CustomerCreateUpdate></CustomerCreateUpdate>
            </Suspense>
        </div>
    );
};

export default CustomerCreateUpdatePage;