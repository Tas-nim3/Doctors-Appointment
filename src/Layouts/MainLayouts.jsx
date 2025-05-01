import React, { Suspense } from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Loading from '../Components/Loading';

const MainLayouts = () => {
    return (
        <>
            <Navbar />
            <div className="bg-base-200 min-h-[calc(100vh-400px)]">
                <Suspense fallback={<Loading />}>
                    <Outlet />
                </Suspense>
            </div>
            <Footer />
        </>
    );
};

export default MainLayouts;
