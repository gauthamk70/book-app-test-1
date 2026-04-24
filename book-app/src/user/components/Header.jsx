import React, { useEffect, useState } from 'react'
import { Link, Links, useNavigate } from 'react-router-dom'

import { CiInstagram } from "react-icons/ci";
import { FaBarsProgress, FaCircleUser, FaXTwitter } from "react-icons/fa6";
import { RiFacebookCircleLine } from "react-icons/ri";
import { CiUser } from "react-icons/ci";
import { server_url } from '../../services/serverURL';


function Header() {
    const [listStatus, setListStatus] = useState(false)

    const [token, setToken] = useState("")
    const [dp, setDp] = useState("")
    const [dropDown, setDropDown] = useState(false)

    const navigate = useNavigate()

    useEffect(() => {
        if (sessionStorage.getItem("token") && sessionStorage.getItem("user")) {
            const userToken = sessionStorage.getItem("token")
            setToken(userToken)
            const user = JSON.parse(sessionStorage.getItem("user"))
            setDp(user.picture)
        }
    }, [token])

    const logout = () => {
        sessionStorage.clear()
        setToken("")
        setDp("")
        setDropDown(false)
        navigate('/')
    }
    return (
        <div>
            <div className='grid grid-cols-3 p-1 bg-gray-100'>
                {/* logo */}
                <div className='flex items-center'>
                    <img width={"50px"} src="https://png.pngtree.com/png-clipart/20250211/original/pngtree-colorful-book-stack-logo-design-perfect-for-education-or-library-projects-png-image_20419032.png" alt="logo" />
                    <h2 className='text-xl font-bold md:hidden'>PageHub</h2>
                </div>
                {/* title */}
                <div className='md:flex justify-center items-center hidden'>
                    <h1 className='text-2xl font-bold'> PageHub</h1>
                </div>
                {/* login block */}
                <div className='md:flex justify-end items-center hidden'>
                    <CiInstagram />
                    <FaXTwitter />
                    <RiFacebookCircleLine />

                    {!token ? <Link to={'/login'}>
                        <button className=" p-2 rounded-lg mx-2 relative inline-flex items-center justify-center overflow-hidden text-sm font-medium text-heading rounded-base group bg-linear-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
                            <CiUser /> Login
                        </button>

                    </Link>
                        :
                        <div className="relative inline-block text-left">
                            <button onClick={() => setDropDown(!dropDown)} className="w-full bg-white px-3 py-2  shadow-xs hover:bg-gray-50">
                                <img width={'40px'} height={'40px'} style={{ borderRadius: '50%' }} className="mx-2" src={dp=="" ? "https://cdn-icons-png.flaticon.com/512/149/149071.png" :dp.startsWith('https://lh3.googleusercontent.com/')?dp:`${server_url}/uploads/${dp}`} alt="user" />
                            </button>
                            {dropDown && <div className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden">
                                <div className="py-1">
                                    <Link className="block px-4 py-2 text-sm text-gray-700" to={'/profile'}>  Profile </Link>
                                    <button onClick={logout} className="block px-4 py-2 text-sm text-gray-700"> Logout</button>
                                </div>
                            </div>}
                        </div>}
                </div>

            </div>
            <nav className='bg-gray-900 w-full text-white md:flex justify-center items-center'>
                {/* menubar and login */}
                <div className='flex justify-between items-center text-2xl md:hidden text-white'>
                    <button onClick={() => setListStatus(!listStatus)}><FaBarsProgress className='text-white' /></button>
                    {/* login link */}
                    {!token ? <Link to={'/login'}>
                        <button className='border border-black rounded px-3 py-2 ms-3 hover:bg-black hover:text-white'><FaCircleUser /> login</button>
                    </Link>
                        : <div className="relative inline-block text-left">
                            <button onClick={() => setDropDown(!dropDown)} className="w-full  px-3 py-2 bg-gray-500 shadow-xs hover:bg-gray-50 rounded">
                                <img width={'40px'} height={'40px'} style={{ borderRadius: '50%' }} className="mx-2" src={dp=="" ? "https://cdn-icons-png.flaticon.com/512/149/149071.png" :dp.startsWith('https://lh3.googleusercontent.com/')?dp:`${server_url}/uploads/${dp}`} alt="user" />
                            </button>
                            {dropDown && <div className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden">
                                <div className="py-1">
                                    <Link className="block px-4 py-2 text-sm text-gray-700" to={'/profile'}> Profile </Link>
                                    <button onClick={logout} className="block px-4 py-2 text-sm text-gray-700"> Logout</button>
                                </div>
                            </div>}
                        </div>}
                </div>
                <ul className={`${listStatus ? "flex flex-col" : "hidden"} md:flex md:flex-row justify-center items-center`}>
                    <li className='md:mx-4 mt-3 md:mt-0'><Link to={'/'}>HOME</Link></li>
                    <li className='md:mx-4 mt-3 md:mt-0'><Link to={'/all-book'}>BOOKS</Link></li>
                    <li className='md:mx-4 mt-3 md:mt-0'><Link to={'/careers'}>CAREERS</Link></li>
                    <li className='md:mx-4 mt-3 md:mt-0'><Link to={'/contact'}>CONTACT</Link></li>
                </ul>

            </nav>

        </div>
    )
}

export default Header
