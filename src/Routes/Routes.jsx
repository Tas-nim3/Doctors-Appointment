import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home";
import MainLayouts from "../Layouts/MainLayouts";
import MyBookings from "../Pages/MyBookings";
import Blogs from "../Pages/Blogs";
import ContactUs from "../Pages/ContactUs";
import ErrorPage from "../Pages/ErrorPage";
import DoctorDetails from "../Pages/DoctorDetails";
const router = createBrowserRouter([
    {
      path:'/',
      Component:MainLayouts,
      errorElement:<ErrorPage/>,
      children:[

        {
          path:'/',
          element:<Home />,
          hydrateFallbackElement:<p>Loading....</p>,
          loader:()=> fetch('../doctors.json'),
  
        },
        {
            path:'/details/:id',
            Component:DoctorDetails,
            loader:()=> fetch('../doctors.json'),
        
        },
        {
          path:'/bookings',
          Component: MyBookings,
      
        },
        {
            path:'/blogs',
            Component: Blogs,
            
        },
        {
            path:'/contacts',
            Component: ContactUs,
        },
        {
          path: '*',
          element: <ErrorPage />,
        },
      ],
    },
    
  ])

  export default router