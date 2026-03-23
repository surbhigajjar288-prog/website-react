import React from 'react'
import "../CSS/"
const Contact = () => {
  return (
   <div className="container">
    <div className='row'> 
      <div className="col-md-6"> 
        <div class="mb-3">
  <label for="exampleFormControlInput1" class="form-label">name</label>
  <input type="text" class="form-control" id="exampleFormControlInput1" placeholder="ENTER YOUR NAME" />
</div>
<div class="mb-3">
  <label for="exampleFormControlInput1" class="form-label">address</label>
  <input type="text" class="form-control" id="exampleFormControlInput1" placeholder="ENTER  YOUR ADDRRESS" />
</div>
<div class="mb-3">
  <label for="exampleFormControlInput1" class="form-label">number</label>
  <input type="number" class="form-control" id="exampleFormControlInput1" placeholder="ENTER YOUR MOBAIL NUMBER" />
</div>

<div class="mb-3">
  <label for="exampleFormControlInput1" class="form-label">Email address</label>
  <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
</div>
</div>

      <div className="col-md-6"> 
        <img src="" alt="ContactImage" />
      </div>
    </div>
    </div>
  )
}

export default Contact
