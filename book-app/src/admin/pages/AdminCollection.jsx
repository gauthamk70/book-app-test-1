import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'

function AdminCollection() {
  const [bookListStatus, setBookListStatus] = useState(true)
  const [userListStatus, setUserListStatus] = useState(false)
  return (
    <>
      <AdminHeader />
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <AdminSidebar />
        </div>
        <div className="col-span-4 p-10">
          <h1 className="text-3xl text-center font-bold">All Collections</h1>
          {/* tabs */}
          <div className="flex justify-center items-center my-8 font-medium text-lg">
            <p onClick={() => { setBookListStatus(true); setUserListStatus(false) }} className={bookListStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Books</p>
            <p onClick={() => { setBookListStatus(false); setUserListStatus(true) }} className={userListStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>User</p>

          </div>
          {/* contents */}

          {
            bookListStatus &&
            <div className="md:grid grid-cols-4 w-full my-5">
              {/* duplicate card */}

              <div className="shadow rounded p-3 m-4">
                <img width={'100%'} height={'100px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7n-pk9wfBa4prO4wU5jEDaX5GF39qB1YRIA&s" alt="book" />
                <div className="flex flex-col justify-center items-center mt-4">
                  <p className="text-blue-700 font-bold text-lg">Author</p>
                  <p>title</p>
                  <p>$45</p>
                  <button class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1.5 px-4 rounded transition-colors">
                    Approve
                  </button>
                  <div className="flex justify-end w-full">
                    <img width={'40px'} height={'40px'} src="https://upload.wikimedia.org/wikipedia/commons/0/08/Check-mark.png" alt="tickmark" />
                  </div>
                </div>
              </div>
            </div>
          }

          {
            userListStatus &&
            <div className="md:grid grid-cols-4 w-full my-5">
              {/* duplicate card */}

              <div className="shadow rounded-lg m-2 bg-gray-200 p-5">
                <p className='text-red-600 font-bold text-md'>ID</p>
                <div className="flex items-center mt-3">
                  <img width={'100px'} height={'100px'} style={{ borderRadius: "50%" }} src="https://img.icons8.com/color/1200/user-male-circle--v9.jpg" alt="user" />


                  <div className="flex flex-col ml-3 w-full">
                    <p className='text-blue-800 text-lg font-bold'>username</p>
                    <p>email</p>
                  </div>
                </div>
              </div>
            </div>
          }


        </div>
      </div>
    </>
  )
}

export default AdminCollection
