import React from 'react'
import './Content.css';

function Content() {
  return (
    <div className='content' style={{display: 'flex', alignItems: 'center'}}>
       <img src='./images/logo-img.jpg' alt='logo-img' style={{width: '50vw', height: '100vh'}}/>
       <div>
         <h1 className='hero-section-heading'>
           <span>Design</span>
           <span>Transform</span>
           <span>Accelerate</span>
        </h1>
        <p className='para'>
            Redefining user experiences through
         <span>Behavioural Science & AI</span>
        </p>
        <p style={{fontSize: '17px'}}>Your Trusted UI UX Design Agency.</p>
       </div>       
    </div>
  )
}

export default Content
