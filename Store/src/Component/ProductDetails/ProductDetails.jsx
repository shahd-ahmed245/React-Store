import axios from 'axios';
import React from 'react'
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
export default function ProductDetails() {
    const { id } = useParams();
    console.log(id);
    
    const [product, setProduct] =useState(null);
    useEffect( ()=> {
    async function fetchProduct() {
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setProduct(response.data);
    };
    
    fetchProduct();
  }, [id]);

    return (
        <>{product && (
            
            <div className="row g-4 w-75 m-auto pt-2">
                <div className="col-12 col-md-6 mb-4 text-center ">
                <img src={product.image} className="img-fluid rounded-start w-100" alt={product.title} />
                </div>
                
                <div className="card-body col-12 col-md-6 mb-4">
                    <h2 className="card-title mb-3">{product.title}</h2>
                    <p className='mb-3 fs-4 text-primary'>${product.price}</p>
                    <p className=' badge bg-secondary '>{product.category}</p>
                    <p className="card-text">{product.description}</p>
                    <div class="d-grid gap-2 col-12 mx-auto">
                        <button class="btn btn-success" type="button">Add to cart</button>
                        <Link to={"/products"}class="btn btn-outline-success" type="button">Back to products</Link>
                    </div>
                </div>
                </div>
        )}
        </>
    )
}

