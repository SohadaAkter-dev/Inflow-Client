import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const CategoryCreateUpdate = lazy(()=>import("../Components/CategoryCreateUpdate"))
const CategoryCreateUpdatePage = () => {
    return (
        <div>
            <Suspense fallback={<Loader></Loader>}>
             <CategoryCreateUpdate></CategoryCreateUpdate>
            </Suspense>
        </div>
    );
};

export default CategoryCreateUpdatePage;