import React, { useState } from 'react';
import './Header.css';

function Header() {
  const [hoverMenu, setHoverMenu] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const togglemode = ()=>{
    setDarkMode(!darkMode);

    document.body.classList.toggle('dark-mode');
  }
  return (
    <div className='header'>
      <div className='logo'>
         <img src='./images/images.png' alt='logo-img' />
      </div>
      <nav>
        <ul className='nav-links'>
          <li>
            <a href='#' className='nav-anchor'>Work</a>
          </li>
          <li className='dropdown'
           onMouseEnter={()=> setHoverMenu('services')}
           onMouseLeave={()=> setHoverMenu(null)}
          >
            <a href='#' className='nav-anchor'>
              Services
              <img src={
                 hoverMenu === 'services' ? './images/arrow-down-sign-to-navigate.png' : './images/full-stop.png'
              } 
              alt='icon-img'
              className={hoverMenu === 'services' ? 'arrow-down-img' : 'fullstop-img'} />
            </a>
            <ul className={`dropdown-items services ${hoverMenu === 'services' ? 'show' : ''}`}>
              <li class='dropdown-card' style={{backgroundColor: '#f6c2caff'}}>
                <a href='#'> Design.</a>
                  <p>
                    Handcraft the <br></br>
                    user experience.
                    <img src='./images/right-arrow.png' alt='arrowmark-img' className='arrow-img' />
                  </p>
              </li>
              <li class='dropdown-card' style={{backgroundColor: '#e9c2f6ff'}}>
                <a href='#'>Technology.</a>
                <p>
                  Leverage the <br></br>
                  power of code.
                   <img src='./images/right-arrow.png' alt='arrowmark-img' className='arrow-img' />
                </p>
              </li>
              <li class='dropdown-card' style={{backgroundColor: '#bad5f1ff'}}>
                <a href='#'>Marketing.</a>
                <p>
                  Creative strategies <br></br>
                  for brands.
                   <img src='./images/right-arrow.png' alt='arrowmark-img' className='arrow-img' />
                </p>
              </li>
            </ul>
          </li>
          <li>
            <a href='#' className='nav-anchor'>Clients</a>
          </li>
          <li className='dropdown'
           onMouseEnter={()=> setHoverMenu('about')}
           onMouseLeave={()=> setHoverMenu(null)}
          >
            <a href='#' className='nav-anchor'>
              About
              <img src={
                 hoverMenu === 'about' ? './images/arrow-down-sign-to-navigate.png' : './images/full-stop.png'
              } 
              alt='icon-img'
              className={hoverMenu === 'about' ? 'arrow-down-img' : 'fullstop-img'} />
            </a>
            <ul className={`dropdown-items about ${hoverMenu === 'about' ? 'show' : ''}`}>
              <li class='dropdown-card' style={{backgroundColor: '#f6c2caff'}}>
                <a href='#'>About Us.</a>
                <p>
                  We are super-efficient <br></br>
                  yet humble to serve you!
                   <img src='./images/right-arrow.png' alt='arrowmark-img' className='arrow-img' />
                </p>
              </li>
              <li class='dropdown-card' style={{backgroundColor: '#e9c2f6ff'}}>
                <a href='#'>Team.</a>
                <p>
                  We are proud of our experienced <br></br>
                  and accomplished team!
                   <img src='./images/right-arrow.png' alt='arrowmark-img' className='arrow-img' />
                </p>
              </li>
              <li class='dropdown-card' style={{backgroundColor: '#bad5f1ff'}}>
                <a href='#'>Career.</a>
                <p>
                  Can you offer <br></br>
                  such experience?
                   <img src='./images/right-arrow.png' alt='arrowmark-img' className='arrow-img' />
                </p>
              </li>
            </ul>
          </li>
          <li>
            <a href='#' className='nav-anchor'>Knowledge</a>
          </li>
        </ul>
      </nav>
      <div className='mode' onClick={togglemode} style={{cursor: 'pointer'}}>
         <img src={
          darkMode ? './images/night-mode.png' : './images/brightness.png'
         } alt='mode-toggle'/>
      </div>
      <button type='button'>Contact</button>
      <hr className={`header-line ${hoverMenu === 'services' || hoverMenu === 'about' ? 'dropdown-open' : ''}`}></hr>
    </div>
  )
}

export default Header;
