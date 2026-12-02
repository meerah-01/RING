import './Sidebar.css'


import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'

import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'

library.add(fas, far, fab)

export function Sidebar ({active, setActive}) {
  return (
    <>
      <div className={`sidebar ${active ? 'active' : ''}`}>
        <ul className='sidebarLinks'>
          <button onClick={() => setActive(false)} className='close'>
            <FontAwesomeIcon icon="fa-solid fa-x"/>
          </button>
          <Link to="/"><li>Home</li></Link>
          <Link to="/explore"><li>Explore</li></Link>
          <Link to="/cart"><li>Cart</li></Link>
          <li>About Ring</li>

        </ul>
      </div>
    </>
  )
}