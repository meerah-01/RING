import './Footer.css'
import { Link } from 'react-router'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

export function Footer ({setActive}) {
  return (
    <>
    <div className="footer">
      <div className='links'>
          <Link to="/" className='navLink'>
          <FontAwesomeIcon icon="fa-regular fa-house" className='icon'/>
          <p>Home</p>
          </Link>
          <Link to="/explore" className='navLink'>
          <FontAwesomeIcon icon="fa-solid fa-search" className='icon'/>
          <p>Explore</p>
          </Link>
          <Link to="/cart" className='navLink'>
          <FontAwesomeIcon icon="fa-solid fa-bag-shopping" className='icon'/>
          <p>Cart</p>
          </Link>
          <button  className='navLink' onClick={() => setActive(true)}>
          <FontAwesomeIcon icon="fa-solid fa-bars" className='icon'/>
          <p>Menu</p>
         </button>
      </div>
    </div>
    </>
  )
}