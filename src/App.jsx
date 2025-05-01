import { Outlet } from 'react-router'
import './App.css'
import { lazy } from 'react';
const Home = lazy(() => import('./Pages/Home'));
const About = lazy(() => import('./Pages/About'));

function App() {
  

  return (
    <>
      
  <Outlet/>
  
  
  </>
  )
}

export default App
