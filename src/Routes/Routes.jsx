import { createBrowserRouter } from "react-router";
import React, { lazy, Suspense } from 'react';
import Loading from "../Components/Loading";

const Home = lazy(() => import("../Pages/Home"));
const MainLayouts = lazy(() => import("../Layouts/MainLayouts"));
const MyBookings = lazy(() => import("../Pages/MyBookings"));
const Blogs = lazy(() => import("../Pages/Blogs"));
const ContactUs = lazy(() => import("../Pages/ContactUs"));
const ErrorPage = lazy(() => import("../Pages/ErrorPage"));
const DoctorDetails = lazy(() => import("../Pages/DoctorDetails"));

const router = createBrowserRouter([
  {
    path: '/',
    Component: () => (
      <Suspense fallback={<Loading />}>
        <MainLayouts />
      </Suspense>
    ),
    errorElement: (
      <Suspense fallback={<Loading />}>
        <ErrorPage />
      </Suspense>
    ),
    children: [
      {
        path: '/',
        element: (
          <Suspense fallback={<Loading />}>
            <Home />
          </Suspense>
        ),
        loader: () => fetch('../doctors.json'),
      },
      {
        path: '/details/:id',
        Component: () => (
          <Suspense fallback={<Loading />}>
            <DoctorDetails />
          </Suspense>
        ),
        loader: () => fetch('../doctors.json'),
      },
      {
        path: '/bookings',
        Component: () => (
          <Suspense fallback={<Loading />}>
            <MyBookings />
          </Suspense>
        ),
      },
      {
        path: '/blogs',
        Component: () => (
          <Suspense fallback={<Loading />}>
            <Blogs />
          </Suspense>
        ),
      },
      {
        path: '/contacts',
        Component: () => (
          <Suspense fallback={<Loading />}>
            <ContactUs />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: '*',
    element: (
      <Suspense fallback={<Loading />}>
        <ErrorPage />
      </Suspense>
    ),
  },
]);
export default router;