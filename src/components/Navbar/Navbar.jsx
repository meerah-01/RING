import './Navbar.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

export function Navbar ({setActive}) {
 
  return (
     <>
       <nav className="nav">
        <div className='left-nav'>
          <button onClick={() => setActive(true)}>
            <FontAwesomeIcon icon="fa-solid fa-bars" className='hamburger'/>
          </button>
          <p>RING</p>
        </div>
        <div className='links'>
          <button className='searchBtn'><FontAwesomeIcon icon="fa-solid fa-search" />
          </button>
          <button className='cartBtn'><FontAwesomeIcon icon="fa-solid fa-bag-shopping" />
          </button>
        </div>
       </nav>
     </>
  )
}

