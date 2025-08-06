import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const ProductList = lazy(()=>import("../Components/ProductList"))
const ProductListPage = () => {
    return (
        <div>
            <Suspense fallback={<Loader></Loader>}>
             <ProductList></ProductList>
            </Suspense>
        </div>
    );
};

export default ProductListPage;