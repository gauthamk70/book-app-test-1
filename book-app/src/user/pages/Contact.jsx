import React from 'react'
import Header from '../components/Header';
import Footer from '../../components/Footer';

function Contact() {
  return (
    <div>
        <Header/>
      <div className="bg-gray-50 py-16 px-6">
      
        <div className="max-w-7xl mx-auto">
  
          {/* TITLE */}
          <div className="text-center mb-12">
            <h1 className="text-3xl font-semibold mb-4">Contacts</h1>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Distinctio inventore placeat nemo voluptatem iure.
            </p>
          </div>
  
          {/* CONTACT INFO */}
          <div className="grid md:grid-cols-3 gap-8 text-center mb-12">
            <div className="flex flex-col items-center">
              <div className="bg-gray-200 p-4 rounded-full mb-3">📍</div>
              <p className="text-gray-700 text-sm">
                123 Main Street, Apt 4B,<br /> Anytown, CA 91234
              </p>
            </div>
  
            <div className="flex flex-col items-center">
              <div className="bg-gray-200 p-4 rounded-full mb-3">📞</div>
              <p className="text-gray-700 text-sm">+91 9874561230</p>
            </div>
  
            <div className="flex flex-col items-center">
              <div className="bg-gray-200 p-4 rounded-full mb-3">✉</div>
              <p className="text-gray-700 text-sm">bookstore@gmail.com</p>
            </div>
          </div>
  
          {/* FORM + MAP */}
          <div className="grid md:grid-cols-2 gap-10">
  
            {/* FORM */}
            <div className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-lg font-medium mb-4">Send me Message</h2>
  
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full p-3 border rounded-md outline-none"
                />
  
                <input
                  type="email"
                  placeholder="Email Id"
                  className="w-full p-3 border rounded-md outline-none"
                />
  
                <textarea
                  rows="5"
                  placeholder="Message"
                  className="w-full p-3 border rounded-md outline-none"
                ></textarea>
  
                <button className="w-full bg-blue-900 text-white py-3 rounded-md hover:bg-blue-800">
                  Send →
                </button>
              </div>
            </div>
  
            {/* MAP */}
            <div className="w-full h-100 rounded-xl overflow-hidden">
              <iframe
                title="map"
                src="https://maps.google.com/maps?q=kakkanad&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
              ></iframe>
            </div>
  
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
}

export default Contact
