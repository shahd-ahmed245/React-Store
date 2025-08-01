import React from 'react'
import { Link } from 'react-router-dom';
export default function Home() {
    return (
        <>
            <div className='   text-center m-auto bg-body-tertiary w-50 mt-5 p-5 border border-primary rounded-5'>
                <h1 className='display-4 mb-3 pt-5 text-primary'><b>ONLINE SHOPPING</b></h1>
                <hr />
                <p className='text-dark-subtle text-dark-emphasis'>This is a simple React application built with Vite, Bootstrap, and Fake Store API.</p>
                <p className='text-dark-subtle text-dark-emphasis'>Browse our collection of products and learn more about React development.</p>
                <Link to={"/products"} type="button" className="btn btn-primary mx-auto">View Products</Link>
            </div>
        </>
    )
}
