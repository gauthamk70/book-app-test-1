import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { PiBookOpenTextBold } from 'react-icons/pi'
import { CiUser } from 'react-icons/ci'
import { GrUserManager, GrUserNew, GrUserWorker } from 'react-icons/gr'
import { FaCircleUser } from 'react-icons/fa6'

function AdminHome() {
  return (
    <>
      <AdminHeader/>
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <AdminSidebar/>
        </div>

        <div className="col-span-4 p-10">
          <div className="md:grid grid-cols-3">
            <div className="md:px-5 my-5 md:my-0">
              <div className="p-4 bg-blue-800  hover:brightness-150 flex items-center text-5xl rounded-3xl text-amber-50">
                <PiBookOpenTextBold/>
                <div className="text-center ms-10 md:ms-0">
                  <h3 className='text-xl'>Total Number of books</h3>
                  <h3 className='text-4xl'>100+</h3>
                </div>
              </div>
            </div>
            <div className="md:px-5 my-5 md:my-0">
               <div className="p-4 bg-green-800  hover:brightness-150 flex items-center text-5xl rounded-3xl text-amber-50">
                <FaCircleUser/>
                <div className="text-center ms-10 md:ms-0">
                  <h3 className='text-xl'>Total Number of Users</h3>
                  <h3 className='text-4xl'>1000+</h3>
                </div>
              </div>
            </div>
            <div className="md:px-5 my-5 md:my-0">
              <div className="p-4 bg-yellow-700  hover:brightness-150 flex items-center text-5xl rounded-3xl text-amber-50">
                <GrUserManager/>
                <div className="text-center ms-10 md:ms-0">
                  <h3 className='text-xl'>Total Number of Employess</h3>
                  <h3 className='text-4xl'>10+</h3>
                </div>
              </div>
            </div>
          </div>
          <div className="md:grid grid-cols-2 p-5 mt-10">
            <div className="my-5 md:my-10">
              bar chart
            </div>
            <div className="my-5 md:my-10 md:ms-10 w-100 h-80">
              pie chart
            </div>
          </div>

        </div>
      </div>
      
    </>
  )
}

export default AdminHome
