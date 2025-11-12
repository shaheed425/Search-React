import React, { useEffect, useState } from 'react'
import './Search.css'


const Search = () => {
    // const [Search ,setSearch] = useState()
    const [data, setData] = useState([])
    const [dat, setDat] = useState([])
    const [input, setInput] = useState("")

    useEffect(() => {
        fetch('https://fakestoreapi.com/products/?limit=15')
            .then(res => res.json())
            .then(json => setData(json));

    }, []);

    function onhandlechange(e) {
        setInput(e.target.value)
        // const value = e.target.value;
        // setInput(value)
        let res = data.filter((val)=>
         val.title.toLowerCase().includes(e.target.value.toLowerCase())
        )
        setDat(res);
    }

    return (
        <div>
            <div className="main-container">
                {/* Mobile Frame */}
                <div className="phone-frame">
                    <div className="phone-screen">
                        <input onChange={onhandlechange}
                            type="text"
                            className="form-control search-input"
                            placeholder="Search..."
                        />

                        <div className="product-list">
                           {
                            input!==""?( dat.map((item) => (
                                <div key={item.id} className="product-item d-flex align-items-center">
                                    <img
                                        src={item.image}
                                        alt={item}
                                        className="product-img"
                                    />
                                    {/* <span className='search-item-title'>{item.title.slice(0,20)}</span> */}
                                    <p className="mb-0 product-name">{item.title}</p>
                                </div>
                            ))):( data.map((item) => (
                                <div key={item.id} className="product-item d-flex align-items-center">
                                    <img
                                        src={item.image}
                                        alt={item}
                                        className="product-img"
                                    />
                                    {/* <span className='search-item-title'>{item.title.slice(0,20)}</span> */}
                                    <p className="mb-0 product-name">{item.title}</p>
                                </div>
                            )))
                           }
                        </div>
                    </div>
                </div>

                {/* Right side text */}
                <div className="text-section">
                    <h1>Filtering a List<br />With a Text Input</h1>
                </div>
            </div>
        </div>
    )
}

export default Search
