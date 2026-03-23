import React from 'react'
import "../CSS/About.css"

const About = () => {
  return (
    <div className='container'>
      <h4 style={{textAlign: "center", margin: "30px" , color: "black"}}> About Us </h4>
      <div className='row'>
        <div className='col-md-6'>
   <img
  className="img-fluid"
  src="https://tse1.mm.bing.net/th/id/OIP.eoNrtlbVlHOh7xUPtH1Z4QHaE5?pid=Api&rs=1&c=1&qlt=95&w=154&h=101"
  alt="image1"
  style={{ height: "400px", width: "400px" }}
/>

        </div>
        <div className='col-md-6'>
          
          <p style={{fontSize: "22px"}}>
               typically consisting of several sentences,
             that focuses on a single idea or topic.
              It is organized around a central topic sentence, 
              supported by body sentences with details and examples, 
              and often concludes with a sentence that summarizes the point or transitions to the next paragraph. 
              Paragraphs help structure and organize written work, 
              making it easier for readers to follow the author's thoughts.  </p>
        </div>
      </div>
        <div className='row'>
            <div className='col-md-6'>

          <p style={{fontSize: "22px"}}>
             A paragraph is a distinct section of writing,
            typically consisting of several sentences,
             that focuses on a single idea or topic.
              It is organized around a central topic sentence, 
              supported by body sentences with details and examples, 
              and often concludes with a sentence that summarizes the point or transitions to the next paragraph. 
              Paragraphs help structure and organize written work, 
              making it easier for readers to follow the author's thoughts.  </p>
       
        </div>
        <div className='col-md-6'>
      <img
  className="img-fluid"
  src="https://tse1.mm.bing.net/th/id/OIP.eoNrtlbVlHOh7xUPtH1Z4QHaE5?pid=Api&rs=1&c=1&qlt=95&w=154&h=101"
  alt="image2"
  style={{ height: "400px", width: "400px" }}
/>
  </div>
  
      </div>

    </div>
  )
}

export default About
