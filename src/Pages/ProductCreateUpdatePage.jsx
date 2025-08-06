import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const ProductCreateUpdate = lazy(()=>import("../Components/ProductCreateUpdate"))
const ProductCreateUpdatePage = () => {
    return (
        <div>
            <Suspense fallback={<Loader></Loader>}>
             <ProductCreateUpdate></ProductCreateUpdate>
            </Suspense>
        </div>
    );
};

export default ProductCreateUpdatePage;