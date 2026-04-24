import React from 'react'
import Header from '../components/Header'
import { Link } from 'react-router-dom'
import { FaBackward } from 'react-icons/fa'

function PaymentError() {
    return (
        <>
            <Header />
            <div className='container min-h-screen flex justify-center items-center'>
                <div className="md:grid grid-cols-2 px-20 justify-center items-center">

                    <div>
                        <h1 className="text-red-500 md:text-4xl">Payment Error !!!</h1>

                        <p className="text-2xl my-10">
                           Payment failed. Please try again. If the issue persists, contact support. We apologize for the inconvenience.
                        </p>

                        <Link
                            to={'/all-book'}
                            className='flex items-center bg-blue-600 w-60 p-2 text-white font-bold'
                        >
                            <FaBackward className='me-2' /> Explore More Books!!!
                        </Link>
                    </div>

                    <div className="flex justify-center items-center">
                        <img
                            src="https://cdn.dribbble.com/users/251873/screenshots/9388228/error-img.gif"
                            alt="payment success"
                        />
                    </div>

                </div>
            </div>

        </>
    )
}

export default PaymentError
