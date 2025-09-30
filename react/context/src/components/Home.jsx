import React, { useContext } from 'react'
import { ProductsContext } from '../App'

const Home = () => {
    let { products,singleProductHandler } = useContext(ProductsContext)

    return (
        <>
            {
                products.map((x) => {
                    return (
                        <>
                            <div className="box">
                                <div className="img" onClick={()=>singleProductHandler(x.id)}>
                                    <img src={x.img} alt="" />
                                </div>
                                <div className="title">
                                    <p>{x.title}</p>
                                    <h3>{x.price}</h3>
                                </div>
                            </div>
                        </>
                    )
                })
            }
        </>

    )
}

export default Home