import React from 'react'
import { Link } from 'react-router-dom'
export default function NotFound() {
    

    return (
        <>
            <div className='text-center m-auto  w-50 mt-5 p-5 '>
                <h1 className='display-4 mb-3 pt-5 '><b>404</b></h1>
                <h5 className='text-dark-subtle text-dark-emphasis'>Oops! Page not found</h5>
                <p className='text-dark-subtle text-dark-emphasis'>The page you're looking for doesn't exist or has been moved.</p>
                <Link to={"/home"} type="button" className="btn btn-light mx-auto rounded-5 border border-2 ">Go Home</Link>
            </div>
            
        </>
    )
}
