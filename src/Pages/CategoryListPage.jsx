import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
const CategoryList = lazy(()=>import("../Components/CategoryList"))
const CategoryListPage = () => {
    return (
        <div>
            <Suspense fallback={<Loader></Loader>}>
                <CategoryList></CategoryList>
            </Suspense>
        </div>
    );
};

export default CategoryListPage;