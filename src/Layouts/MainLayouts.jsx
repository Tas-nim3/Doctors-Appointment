import React, { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom'; 
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Loading from '../Components/Loading';

const MainLayouts = () => {
    const location = useLocation(); 
    const isErrorPage = location.pathname === '/error' || location.pathname === '/404'; 

    return (
        <>
            <Navbar />
            <div className="bg-base-200 min-h-[calc(100vh-400px)]">
                <Suspense fallback={<Loading />}>
                    <Outlet />
                </Suspense>
            </div>
            
          
            {!isErrorPage && <Footer />}
        </>
    );
};

export default MainLayouts;
