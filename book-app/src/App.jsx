
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './user/pages/Home'
import Allbook from './user/pages/Allbook'
import Contact from './user/pages/Contact'
import Auth from './pages/Auth'
import Profile from './user/pages/Profile'
import Viewbook from './user/pages/Viewbook'
import AdminHome from './admin/pages/AdminHome'
import AdminCollection from './admin/pages/AdminCollection'
import AdminProfile from './admin/pages/AdminProfile'
import { useState } from 'react'
import Preloader from './components/Preloader'

function App() {

  const[loader,setLoader] = useState(true)

  setTimeout(()=>{
    setLoader(false)
  },1000)

  return (
    <>

      <Routes>
        <Route path='/' element={loader?<Preloader/>:<Home />} />
        <Route path='/all-book' element={<Allbook />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />

        {/* user */}
        <Route path='/profile' element={<Profile />} />
        <Route path='/view/:id' element={<Viewbook />} />

        {/* admin */}
        <Route path='/admin/home' element={<AdminHome />} />
        <Route path='/admin/collection' element={<AdminCollection />} />
        <Route path='/admin/profile' element={<AdminProfile />} />



      </Routes>
    </>
  )
}

export default App
