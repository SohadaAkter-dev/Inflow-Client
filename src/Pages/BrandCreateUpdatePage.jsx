import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const BrandCreateUpdate = lazy(()=>import("../Components/BrandCreateUpdate"))
const BrandCreateUpdatePage = () => {
    return (
        <div>
            <Suspense fallback={<Loader></Loader>}>
                 <BrandCreateUpdate></BrandCreateUpdate>
            </Suspense>
        </div>
    );
};

export default BrandCreateUpdatePage;