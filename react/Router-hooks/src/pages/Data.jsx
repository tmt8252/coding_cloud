import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Data = () => {

    let [records, setRecords] = useState([])


    const fetchRowData = async () => {
        const response = await fetch(
            "https://res.cloudinary.com/dpiiduvvx/raw/upload/v1703580765/API/productsAPI"
        );


        const objData = await response.json();

        setRecords([
            ...objData.earbud,
            ...objData.tshirt,
            ...objData.shoes,
            ...objData.tshirtWomen,
        ]);
    };



    useEffect(() => {
        fetchRowData()

        // axios.get("https://res.cloudinary.com/dpiiduvvx/raw/upload/v1703580765/API/productsAPI").then(res => setRecords(res.data))
    }, [])

    return (
        <>

            <div className="wrapper">

                {
                    records.map((x) => {
                        return (
                            <>
                                <img src={x.img1} alt="" />
                                <h1>{x.price}</h1>
                                <h2>{x.title}</h2>

                            </>
                        )
                    })
                }
            </div>

        </>
    )
}

export default Data