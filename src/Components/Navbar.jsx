import React from 'react'
import { NavLink } from 'react-router-dom'
import "../CSS/Navbar.css";

const Navbar = () => {
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-body-tertiary" style={{background: "white"}}>
  <div className="container-fluid">
   
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="/navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0" >
        <li className="nav-item">
          <NavLink className="nav-link active" aria-current="page" to="/" style={{fontSize:"20px" }} >Home</NavLink>
        </li>
       
        <li className="nav-item">
          <NavLink className="nav-link" style={{fontSize:"20px" }} to="/about">About</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link" style={{fontSize:"20px" }} to="/contact">contact</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link"  style={{fontSize:"20px" }} to="/faq">FAQ</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link" style={{fontSize:"20px" }} to="/feedback">Feedback</NavLink>
        </li>
         
         <li className="nav-item">
          <NavLink className="nav-link" style={{fontSize:"20px" }} to="/service">Service</NavLink>
        </li>
      
      </ul>
   
    </div>
  </div>
</nav>
    </>
    
  )
}

export default Navbar
