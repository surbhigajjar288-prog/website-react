import React from 'react'

const Home = () => {
  return (
  <div className="container"> 
  <div className="row"> 
    <div id="carouselExample" class="carousel slide">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="..." class="d-block w-100" alt="image1" />
    </div>
    <div class="carousel-item">
      <img src="..." class="d-block w-100" alt="image2" />
    </div>
    <div class="carousel-item">
      <img src="..." class="d-block w-100" alt="image3" />
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div> 
  </div>

  <div className="row"> 
    <div className='col-md-4'>
      
    </div>
  </div>
  </div> 
  )
}

export default Home
