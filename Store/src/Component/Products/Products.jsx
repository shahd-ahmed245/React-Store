import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';
export default function Products() {
    let [productsArray , setProductsArray]= useState([]);
    async function getProducts() {
        const {data} = await axios.get('https://fakestoreapi.com/products');
        setProductsArray(data);
         
    }
    useEffect(()=>{
        getProducts();
    },[])
    
    return (
        <>
        <div className=' px-5  mt-0 m-5'>
            <h2 className='m-4 text-primary '>Products</h2>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                {productsArray.map((product)=>(
                        <div className="col">
                        <div className="card shadow-sm border-primary-subtle border-2 rounded-4" style={{padding: '10px'}}>
                            <img src={product.image} className="card-img-top w-100" alt="product img" />
                            <div className="card-body text-center">
                            <h5 className="card-title text-truncate">{product.title}</h5>
                            <p className="card-text">{product.price} $</p>
                            <Link to={`/product/${product.id}`} class="btn btn-primary text-white hover:bg-gradient-to-bl " role="button">View Details</Link>
                            </div>
                        </div>
                        </div>
                ))}
            </div>
        </div>
        </>
    )
}
