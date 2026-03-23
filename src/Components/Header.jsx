import React from 'react'
import "../CSS/Header.css";
const Header = () => (
 <div className='container-fuild'>
    <div className='row'>
        <div className='col-md-6'>
    <img className="img-fluid" src="https://thewowstyle.com/wp-content/uploads/2015/01/nature-images..jpg"  />
    </div>
     
  
          <div className='col-md-6'>    
    <form className="d-flex" role="search">
      <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"  />
      <button className="btn btn-outline-success" type="submit"> Search</button>
    </form>
        </div>
  </div>
  </div>


)

export default Header
