import React from 'react'

function Footer() {
  return (
    <div>
        <footer className="bg-blue-950 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          
          {/* ABOUT */}
          <div>
            <h3 className="font-semibold mb-3">ABOUT US</h3>
            <p className="text-sm text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
              Cupiditate dolorem veniam deserunt quisquam.
            </p>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="font-semibold mb-3">NEWSLETTER</h3>
            <p className="text-sm text-gray-300 mb-4">
              Stay updated with our latest trends
            </p>
            <div className="flex">
              <input
                type="text"
                placeholder="Email ID"
                className="px-4 py-2 w-full text-black outline-none"
              />
              <button className="bg-yellow-400 px-4">→</button>
            </div>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="font-semibold mb-3">FOLLOW US</h3>
            <p className="text-sm text-gray-300 mb-2">Let us be social</p>
            <div className="flex gap-4 text-lg">
              <span>📷</span>
              <span>✖</span>
              <span>📘</span>
              <span>💼</span>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-gray-400 mt-10">
          © 2023 All rights reserved
        </p>
      </footer>
    </div>
  )
}

export default Footer
