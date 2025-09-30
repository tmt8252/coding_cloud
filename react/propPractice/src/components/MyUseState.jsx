import React, { useRef } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const MyUseState = () => {
    const [data, setData] = useState([])
    const name = useRef()

    // useEffect(() => {
    //     alert("Hello World")
    // }, [])

    const Arr = () => {
        
        // setData(name.value)
        // console.log(data)
    }

    return (
        <>
            <div>
                <p>Enter your name here : </p>
                <input type="text" ref={name} /> <br />
                <button onClick={Arr}>Click here</button>
                {
                    data.map((x) => {
                        <h1>{x.value}</h1>
                    })
                }
            </div>
        </>
    )
}

export default MyUseState