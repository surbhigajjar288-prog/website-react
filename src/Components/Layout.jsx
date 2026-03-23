import React from 'react';
import {Outlet} from "react-router-dom";
import Header from "../Components/Header";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";


const layout = () => {
  return (
    <>
    <Header/>
    <Navbar/>
    <main>
        <Outlet />
    </main>
    <Footer/>

    </>
    
  )
}

export default layout
