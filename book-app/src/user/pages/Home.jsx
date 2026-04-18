import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { toast } from 'react-toastify'
import { ToastContainer } from 'react-toastify'
import { getHomeBooksAPI } from '../../services/allAPI'
import { useContext } from 'react'
import { searchContext } from '../../ContextAPI/ShareContext'

function Home() {
  // const [searchKey, setSearchKey] = useState("")
  const{searchKey, setSearchKey} = useContext(searchContext)
  const navigate = useNavigate()
  const [homeBooks, setHomeBooks] = useState([])
 

  useEffect(() => {
    getHomeBooks()
  }, [])

  const handleSearch = () => {
    if (!searchKey) {
      toast.warning("please Login!")
      setTimeout(() => {
        navigate('/login')
      }, 2000)

    } else if (sessionStorage.getItem("token") && searchKey) {
      navigate('/all-book')
    } else {
      toast.error("Something went wrong")
    }
  }

  const getHomeBooks = async () => {
    const result = await getHomeBooksAPI()
    if (result.status == 200) {
      setHomeBooks(result.data)
    } else {
      console.log(result);

    }
  }
  // console.log(homeBooks);


  return (
    <div>
      <Header />

      {/* HERO SECTION */}
      <section className="h-[80vh] flex flex-col justify-center items-center text-center bg-gray-400 text-white px-4 bg-[url('https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center">
        <h1 className="text-5xl font-semibold mb-4">Wonderful Gifts</h1>
        <p className="mb-6 text-lg">Give your family and friends a book</p>

        <div className="flex items-center bg-white rounded-full overflow-hidden w-full max-w-xl shadow-md">
          <input
            onChange={e => setSearchKey(e.target.value)}
            type="text"
            placeholder="Search Books"
            className="flex-1 px-5 py-3 outline-none text-gray-700"
          />
          <button onClick={handleSearch} className="px-5 text-gray-600 cursor-pointer">🔍</button>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <p className="text-center text-sm text-gray-500">NEW ARRIVALS</p>
        <h2 className="text-center text-2xl font-semibold mb-10">
          Explore Our Latest Collection
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {homeBooks?.length > 0 ? homeBooks.map((book) => (
            <div
              key={book?._id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition p-4"
            >

              <img className="h-56 bg-gray-200 rounded-md mb-4" src={book ?. imageUrl} alt="" />
              <h3 className="font-medium text-lg">{book?.title}</h3>
              <p className="text-gray-500 text-sm mb-2">{book?.author}</p>
              <p className="font-semibold">{book?.discountPrice}</p>
            </div>
          )) :
            <p>Loading...</p>}
        </div>

        <div className="text-center mt-10">
          <Link to={'/all-book'}>
            <button className="bg-blue-900 text-white px-6 py-2 rounded-md hover:bg-blue-800">
              Explore More
            </button>
          </Link>
        </div>
      </section>

      {/* FEATURED AUTHORS */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-sm text-gray-500">FEATURED AUTHORS</p>
            <h2 className="text-2xl font-semibold mb-4">
              Captivates with every word
            </h2>
            <p className="text-gray-600 mb-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Nesciunt fuga nostrum illum distinctio eum quidem recusandae.
            </p>
            <p className="text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Sunt earum possimus accusantium necessitatibus id neque.
            </p>
          </div>

          <div className="h-80 bg-gray-200 rounded-xl"></div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 px-6 bg-gray-50 text-center">
        <p className="text-sm text-gray-500">TESTIMONIALS</p>
        <h2 className="text-2xl font-semibold mb-10">
          See What Others Are Saying
        </h2>

        <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">
          <div className="w-20 h-20 mx-auto rounded-full bg-gray-200 mb-4"></div>
          <h3 className="font-medium">Treesa Joseph</h3>
          <p className="text-gray-600 mt-4 text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Consequuntur deserunt optio eum dolorum iure.
          </p>
        </div>
      </section>

      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={5000}

        theme="light"

      />

    </div>
  )
}

export default Home
