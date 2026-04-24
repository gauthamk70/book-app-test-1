import React, { useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { useEffect } from 'react'
import { getAllAdminBooksAPI, getAllAdminUsersAPI, getUpdateBookStatusAPI } from '../../services/allAPI'
import { server_url } from '../../services/serverURL'
import { ToastContainer, toast } from 'react-toastify';


function AdminCollection() {
  const [bookListStatus, setBookListStatus] = useState(true)
  const [userListStatus, setUserListStatus] = useState(false)
  const [allBooks, setAllBooks] = useState([])
  const [allUsers, setAllUsers] = useState([])

  useEffect(() => {
    const token = sessionStorage.getItem("token")
    getAllBooks(token)
    getAllUsers(token)
  }, [])

  const getAllBooks = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllAdminBooksAPI(reqHeader)
    if (result.status == 200) {
      setAllBooks(result.data)
    } else {
      console.log(result);

    }
  }

  const getAllUsers = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllAdminUsersAPI(reqHeader)
    if (result.status == 200) {
      setAllUsers(result.data)
    } else {
      console.log(result);

    }
  }

  const getUpdatebooks = async (bookId) => {
    const token = sessionStorage.getItem("token")
    if (token) {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await getUpdateBookStatusAPI(bookId, reqHeader)
      if (result.status == 200) {
        toast.success("book approved")
        getAllBooks(token)
      } else {
        console.log(result);

      }

    }
  }
  // console.log(allUsers); 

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

              {allBooks?.length > 0 ? allBooks.map((book) => (
                <div key={book?._id} className="shadow rounded p-3 m-4">
                  <img width={'100%'} height={'100px'} src={book?.imageUrl} alt="book" />
                  <div className="flex flex-col justify-center items-center mt-4">
                    <p className="text-blue-700 font-bold text-lg">{book?.author}</p>
                    <p>{book?.title}</p>
                    <p>${book?.price}</p>
                  {book?.status!='Approved'?  <button onClick={()=>getUpdatebooks(book?._id)} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1.5 px-4 rounded transition-colors">
                      Approve
                    </button>
                    :
                    <div className="flex justify-end w-full">
                      <img width={'40px'} height={'40px'} src="https://upload.wikimedia.org/wikipedia/commons/0/08/Check-mark.png" alt="tickmark" />
                    </div>}
                  </div>
                </div>


              )) : null
              }
            </div>
          }

          {
            userListStatus &&
            <div className="sm:grid grid-cols-3 w-full my-5">
              {/* duplicate card */}

              {allUsers?.length > 0 ? allUsers.map(user => (
                <div key={user?._id} className="shadow rounded-lg m-2 bg-gray-200 p-5">
                  <p className='text-red-600 font-bold text-md'>ID: {user?._id}</p>
                  <div className="flex items-center mt-3">
                    {user?.picture ? <img width={'100px'} height={'100px'} style={{ borderRadius: "50%" }} src={user?.picture.startsWith('https://lh3.googleusercontent.com/') ? user.picture : `${server_url}/uploads/${user?.picture}`} alt="user" />
                      :
                      <img width={'100px'} height={'100px'} style={{ borderRadius: "50%" }} src="https://img.icons8.com/color/1200/user-male-circle--v9.jpg" alt="user" />

                    }


                    <div className="flex flex-col ml-3 w-full">
                      <p className='text-blue-800 text-lg font-bold'>{user?.username}</p>
                      <p>{user?.email}</p>
                    </div>
                  </div>
                </div>


              )) : <p>Loading....</p>
              }
            </div>
          }


        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}

        theme="light"

      />
    </>
  )
}

export default AdminCollection
