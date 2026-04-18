import React from 'react'

function AdminHeader() {
  return (
    <div>

      <div className="flex justify-between items-center p-3 md:px-20">
        {/* logo */}
        <div className="flex items-center">
          <img width={'50px'} height={'50px'} src="https://png.pngtree.com/png-clipart/20250211/original/pngtree-colorful-book-stack-logo-design-perfect-for-education-or-library-projects-png-image_20419032.png" alt="logo" />
<h1 className="text-2xl ms-2 font-bold">BOOK STORE</h1>
        </div>
        {/* logout block */}

        <button className="border border-black rounded-3xl px-3 py-2 ms-3 hover:bg-black hover:text-amber-50">
          Logout
        </button>

      </div>
      <div className="w-full p-3 bg-black text-white">
        <p>Welcome,  Admin! You're all set to manage and monitor the system. Let’s get to work!</p>
      </div>
    </div>
  )
}

export default AdminHeader
