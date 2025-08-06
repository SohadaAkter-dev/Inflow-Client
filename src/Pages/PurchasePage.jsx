import React, { Suspense, lazy } from 'react';
import Loader from '../Components/Loader';
import PurchaseCreateUpdate from '../Components/PurchaseCreateUpdate';
const purchaseCreate = lazy(()=>import("../Components/PurchaseCreateUpdate"))
const PurchasePage = () => {
    return (
        <div>
            <Suspense fallback={<Loader></Loader>}>
                 <PurchaseCreateUpdate/>
            </Suspense>
        </div>
    );
};

export default PurchasePage;