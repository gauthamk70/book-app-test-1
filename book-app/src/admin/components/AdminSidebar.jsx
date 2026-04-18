import React from 'react'
import { BsCollection } from 'react-icons/bs'
import { CiHome, CiSettings } from 'react-icons/ci'
import { Link } from 'react-router-dom'


function AdminSidebar() {
  return (
    <>
      <div className="bg-blue-100 md:min-h-screen h-fit md:flex text-center flex-col py-10">
        <div className="flex justify-center"><img style={{width:"100px", height:"100px",borderRadius:"50%"}} className='border-7 border-white' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIf4R5qPKHPNMyAqV-FjS_OTBB8pfUV29Phg&s" alt="admin profile" /></div>
      <h1 className='text-xl font-bold my-5'>Admin name</h1>
      <div className="md:text-left mx-auto mt-10">
        <div className="mt-3">
          <Link className='flex gap-2 items-center hover:font-bold' to={'/admin/home'}> <CiHome/> Home</Link>
        </div>
         <div className="mt-3">
          <Link className='flex gap-2 items-center hover:font-bold' to={'/admin/collection'}> <BsCollection/> Collections</Link>
        </div>
         <div className="mt-3">
          <Link className='flex gap-2 items-center hover:font-bold' to={'/admin/profile'}> <CiSettings/> Profile</Link>
        </div>
      </div>
      </div>
    </>
  )
}

export default AdminSidebar
