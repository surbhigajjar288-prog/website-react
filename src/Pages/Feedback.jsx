import React from 'react'
import "../CSS/Feedback.css"
function Feedback() {
  return (
    <div>
      <form className='feedback'>

     <label for="username">username</label>
      <input type="text" id="username" name="username"/>
      <label  for="feedback">feedback</label>
      <input  type="textarea"/>
      <label for="submit"  id="submit" name="submit"/>
      <input type="submit"></input>
      </form>
     </div>
  )
}

export default Feedback
