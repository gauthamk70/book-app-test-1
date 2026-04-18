import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'

function AdminProfile() {
  return (
    <>
      <AdminHeader />
      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <AdminSidebar />
        </div>
        <div className="col-span-4 p-10">
          <h1 className="text-3xl text-center font-bold">Settings</h1>
          <div className="md:grid grid-cols-2 gap-5 mx-5 items-center">
            <div>
              <p className='text-justify mt-3'>Lorem ipsum, dolor sit amm impedit iste dolores ips ipsum, dolor sit amm impedit iste dolores ipsam a ipsum, dolor sit amm impedit iste dolores ipsam aam adipisci quam inventore beatae qui voluptates aspernatur libero dolorum numquam! Ratione architecto debitis beatae inventore tenetur quae rem ea.</p>
              <p className='text-justify mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates sit nulla hic eveniet eum quae itaque, molestias quisquam inventore tenetur veritatis! Illo deserunt dolorem sed perspiciatis necessitatibus voluptatibus assumenda molestiae?
                Voluptatem ad repellendus harum! Eveniet alias animi dolor quaerat cupiditate aut qui! At a non repellendus id facere molestiae voluptatem autem blanditiis reiciendis quam in, iste officia labore totam ipsum!
                Quam eveniet, quae, modi repudiandae maiores iusto nam itaque numquam a ex doloribus id odio quod nostrum, obcaecati dolore! Sit incidunt eos cupiditate commodi saepe doloribus harum facere eaque voluptatibus.
                Dolor nam placeat nisi dolorem, in tempore neque modi ipsa. Nostrum officiis asperiores corporis qui, eius modi atque dolorem aut obcaecati aliquam maxime distinctio in quibusdam ea hic voluptas quidem.</p>

            </div>
            <div className="rounded bg-blue-100 p-10 flex justify-center items-center flex-col mt-10 md:mt-0">
              <label htmlFor="bookImage">
                <input type="file" id='bookImage' className='hidden' />
                <img style={{ width: "200px", height: "200px", borderRadius: "50%" }} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIf4R5qPKHPNMyAqV-FjS_OTBB8pfUV29Phg&s" alt="book" width={'200px'} height={'200px'} />
              </label>

              <div className='mb-3'>
                <input type="text" placeholder='Profile' className=' mt-2 w-full p-2 rounded-lg placeholder-gray-400 text-black bg-white' />
              </div>

              <div className='mb-3'>
                <input type="text" placeholder='Password' className=' mt-2 w-full p-2 rounded-lg placeholder-gray-400 text-black bg-white' />
              </div>

              <div className='mb-3'>
                <input type="text" placeholder='Confirm Password' className=' mt-2 w-full p-2 rounded-lg placeholder-gray-400 text-black bg-white' />
              </div>
              <div class="flex gap-3">
                <button class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition">
                  Reset
                </button>

                <button class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition">
                  Update
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default AdminProfile
