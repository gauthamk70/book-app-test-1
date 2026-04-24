import React, { useEffect, useState } from "react";
import { FaHome, FaBook, FaBriefcase, FaCog, FaEye } from "react-icons/fa";
import Header from "../components/Header";
import { getAllBooksAPI } from "../../services/allAPI";
import { useContext } from "react";
import { searchContext } from "../../ContextAPI/ShareContext";
import { Link } from "react-router-dom";
import { FaBarsProgress } from "react-icons/fa6";


function AllBook() {
   const { searchKey, setSearchKey } = useContext(searchContext)

  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])
  const[categories,setCategories]=useState([])
  const[tempBooks,setTempBooks]=useState([])
 


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const userToken = sessionStorage.getItem("token")
      setToken(userToken)
      getallBooks(userToken)

    }
  }, [searchKey])

  const getallBooks = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllBooksAPI(reqHeader, searchKey)
    if (result.status == 200) {
      setAllBooks(result.data)
      setTempBooks(result.data)
      // add categories
      const tempCategory=result.data.map(item=>item.category)
      setCategories([...new Set(tempCategory)]);
      
    } else {
      console.log(result);

    }
  }
  // console.log(categories);

  const filterBook=(category)=>{
    if(category!="no filter"){
      setAllBooks(tempBooks.filter(item=>item.category==category))

    }else{
      setAllBooks(tempBooks)
    }
  }

  return (
    <>
      <Header />
      {token ? <div className="flex min-h-screen bg-gray-100">
        {/* side bar */}
        <div className="col-span-1 ps-5 pt-5">
          <div className="flex justify-between">
            <h1 className="text-2xl font-semibold">Filter</h1>
            <button className="text-2xl md:hidden"><FaBarsProgress /></button>
          </div>
          <div className='md:block hidden'>
           { categories?.map((item,index)=>(
            <div key={index} className="mt-3">
              <input name="filter" type="radio" id={item} onClick={()=>filterBook(item)} />
              <label className="ms-3" >
                {item}
              </label>
            </div>

           )) }
            <div className="mt-3">
              <input type="radio" id="noFilter" name="filter" onClick={()=>filterBook("no filter")} />
              <label className="ms-3">
                No-Filter
              </label>
            </div>
          </div>
        </div>

        {/* Main Section */}
        <div className="flex-1">





          {/* Content */}
          <div className="p-6">

            <h2 className="text-center text-xl mb-1">All Books</h2>

            <div className="max-w-sm mx-auto mt-5">

              {/*search bar  */}
              <div className="flex max-w-sm mx-auto my-3 gap-2">
                <input
                  value={searchKey}
                  onChange={e => setSearchKey(e.target.value)}
                  type="text"
                  placeholder="Search..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-gray-500"
                />
                <button className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors">
                  Search
                </button>
              </div>
            </div>

            {/* Book Grid */}
            <div className="grid grid-cols-4 gap-6">

              {/* Card 1 */}
              {allBooks.length > 0 ? allBooks.map(book => (
                <div  className="bg-white p-3 rounded shadow relative" hidden={book.status=="pending" || book.status=="sold"}>
                {/* <FaEye className="absolute top-2 right-2 text-gray-500 cursor-pointer" /> */}
                <img
                  src={book?.imageUrl}
                  className="w-full h-55 object-cover mb-3"
                />
                <h3 className="text-blue-600 text-sm">{book?.author}</h3>
                <p className="text-sm">{book?.title}</p>

                <p className="text-blue-600 text-sm">${book?.discountPrice}</p>
                <Link className="bg-amber-600 px-2 py-1 rounded text-white hover:bg-amber-700 transition-colors" to={`/view/${book?._id}`}>view book</Link>
              </div>)) : <p>Loading...</p>
              }








            </div>

          </div>
        </div>
      </div> : <p>please login to view more</p>}
    </>
  );
}

export default AllBook;