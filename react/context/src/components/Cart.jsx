import React, { useState } from 'react'
import { useContext } from 'react'
import { ProductsContext } from '../App'

const Cart = () => {

  let { cartarr, remove } = useContext(ProductsContext)
  const [qty, setQty] = useState(1)

  const minus = () => {
    if (qty > 1) {
      setQty(qty - 1)
    }
  }

  const plus = () => {
    setQty(qty + 1)
  }
  return (
    <>
      <div>

        {
          cartarr.map((x) => {
            return (
              <>
                <div className="wrapper">
                  <div className="img">
                    <img src={x.img} alt="" />
                  </div>
                  <div className="pt">
                    <p>{x.title}</p>
                    <h3>Rs. {x.price}</h3>
                  </div>
                  <span>Qty. </span>
                  <button onClick={minus} className='idbtn'>-</button>
                  <span>{qty} </span>
                  <button onClick={plus} className='idbtn'>+</button>
                  <div className="rem">

                    <button onClick={() => remove(x.id)} className='removebtn'>
                      Remove
                    </button>

                  </div>
                </div>
              </>
            )
          })
        }


      </div>


    </>
  )
}

export default Cart