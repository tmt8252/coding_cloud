import React from 'react'
import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { ProductsContext } from '../App'

const Navigation = () => {
let {cartarr} = useContext(ProductsContext)
    
    return (
        <nav>
            <div>
                <h3 className="Logo">Logo</h3>
            </div>


            <ul>
                <li><NavLink to={'/'}>Home</NavLink></li>
                <li><NavLink to={'/cart'}>Cart ({cartarr.length})</NavLink></li>
            </ul>
            {/* <h3 onClick={slider} className='cartbtn'>cart<sup>{cartarr.length}</sup></h3> */}
        </nav>
    )
}

export default Navigation