import { useState } from 'react'
function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    return(
        <header>
           <div className="logo">
              <a href="#">
             <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 40 40"
  width="100"
  height="100"
  shape-rendering="crispEdges"
  role="img"
  aria-label="Pixelistas logo"
>
 
  <path fill="#59392D"
    d="M10 11H30V12H31V13H32V28H31V29H30V30H23V31H26V32H27V34H26V35H14V34H13V32H14V31H17V30H10V29H9V28H8V13H9V12H10Z"/>
 
  <path fill="#EAC5AE"
    d="M10 12H30V13H31V28H30V29H10V28H9V13H10Z"/>

  
  <path fill="#F5DAC6"
    d="M10 12H30V13H31V15H30V14H10V15H9V13H10ZM10 26H30V28H10Z"/>
 
  <path fill="#59392D"
    d="M11 13H29V14H30V26H10V14H11Z"/>

   
  <path fill="#EBCBB6"
    d="M11 14H29V25H11Z"/>
 
  <path fill="#D9AC91"
    d="M28 21H29V25H25V24H26V23H28ZM9 15H10V26H9ZM10 27H22V29H10Z"/>
 
  <path fill="#FFF1E4"
    d="M13 15H15V16H14V17H12V16H13ZM12 18H13V19H12Z"/>

  
  <path fill="#59392D"
    d="M17 16H19V17H20V18H21V19H22V20H23V21H22V22H22V23H23V24H21V23H20V22H19V23H17Z"/>
 
  <path fill="#FFF1E4"
    d="M18 17H19V18H20V19H21V20H22V21H20V22H21V23H22V24H21V23H20V22H19V21H18Z"/>
  
  <path fill="#92634D"
    d="M22 15H23V17H22ZM24 17H25V18H24ZM23 18H24V19H23ZM24 19H26V20H24ZM25 27H26V28H25ZM27 27H28V28H27ZM29 27H30V28H29Z"/>

   
  <path fill="#EAC5AE"
    d="M18 30H22V32H26V33H14V32H18Z"/>

   
  <path fill="#D1A185"
    d="M18 30H22V31H18Z"/>
 
  <path fill="#F5DAC6"
    d="M15 32H25V33H15Z"/>
 
  <path fill="#C99B81"
    d="M30 8H32V10H30ZM32 6H33V7H32ZM6 30H8V32H6ZM7 33H8V34H7Z"/>

  <path fill="#A97960"
    d="M33 10H35V12H33ZM8 32H9V33H8Z"/>
</svg>
        </a>
           </div>
           <div className="search-box">

           </div>
            {menuOpen && (
           <nav className="mobile-nav">
            <ul>
                <li><a href="#">خانه</a></li>
                <li><a href="#">اعضا</a></li>
                <li><a href="#">پروژه</a></li>
                <li><a href="#">وبلاگ</a></li>
            </ul>
           </nav>
           )}
           <div className="github">
            <i className="fa-brands fa-github"></i>
           </div>
           <button className='menu' onClick={() => setMenuOpen(!menuOpen)}>
             <i className='fa fa-bars'></i>
           </button>
        </header>
    )
}

export default Navbar