import { useEffect, useState } from "react";

export default function Api() {

    const [data, setData] = useState([]);

    const apiData = async () => {
        const response = await fetch("https://res.cloudinary.com/dpiiduvvx/raw/upload/v1703580765/API/productsAPI");
        const { earbud, tshirt, shoes, tshirtWomen } = await response.json();
        setData([...earbud, ...tshirt, ...shoes, ...tshirtWomen])
    };

    useEffect(() => {
        apiData();
        // const storedProducts = localStorage.getItem("products");
        // if (storedProducts) {
        //     setData(JSON.parse(storedProducts))
        // }
    }, []);
    
    
    const addCart = () => {
        localStorage.setItem("products", JSON.stringify(data));
        console.log("hello");
        
    }

    return (
        <>
            <div className="container">
                    {
                        data.map(v => (
                            <>
                                <div key={v.id} className="cart-item">
                                    <img src={v.img2} />
                                    <p>{v.title}</p>
                                    <p className="category"><span>Category :</span> {v.category}</p>
                                    <p className="price"><span>Price :</span> {v.price}</p>
                                    <button className="addCart" onClick={addCart}>Add to cart</button>
                                </div>
                            </>
                        ))
                    }
            </div>
        </>
    );
}
