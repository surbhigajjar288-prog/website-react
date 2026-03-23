import React from 'react'
import { NavLink } from 'react-router-dom'
const Footer = () => {
  return (
     <div className='container'>
    <div className='row'>
        <div className='col-md-4'>
            <li className="nav-item">
          <NavLink className="nav-link active" aria-current="page" to="/">Home</NavLink>
        </li>
       
        <li className="nav-item">
          <NavLink className="nav-link" to="/about">About</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link" to="/contact">contact</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link" to="/faq">FAQ</NavLink>
        </li>
         <li className="nav-item">
          <NavLink className="nav-link" to="/feedback">Feedback</NavLink>
        </li>
         
         <li className="nav-item">
          <NavLink className="nav-link" to="/service">Service</NavLink>
        </li>
        </div>
        <div className='col-md-4'>
            <li className="nav-item">instagram</li>
              <li className="nav-item">snapchats</li>
                <li className="nav-item">whatsAPP</li>
                  <li className="nav-item">twitter</li>
                    <li className="nav-item">telegram</li>
                      <li className="nav-item">facebook</li>

        </div>
        <div className='col-md-4'>
          <label>Mail Id:</label><br/>
          <NavLink to="mailto:surbhigajjar288@gmail.com" >surbhigajjar288@gmil.com</NavLink> <br />
          <label>Contact Number:</label><br/>
          <NavLink tel="7043362511">7043362511</NavLink>

        </div>
       </div>
       <div className='row'> 
        <h3 style={{textAlign:"center", margin: "20px", fontSize:"20px"}} > @copywrite by Surbhi </h3>
       </div>
       </div>

       
      
  )
}

export default Footer
