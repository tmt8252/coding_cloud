import React, { useContext } from 'react'
import { ProductsContext } from '../App'

const Singleproduct = () => {
    let {singlepage,Add} = useContext(ProductsContext)
    return (
        <>

           <div className="columns">
            <div className="col1">
                <img src={singlepage.img} alt="" />
            </div>
            <div className="title">
                <p>{singlepage.title}</p>
                <h3>{singlepage.price}</h3>
                <button className='addToCart' onClick={()=>Add(singlepage.id)}>Add to cart</button>
            </div>
           </div>
        </>
    )
}

export default Singleproduct