import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import Signup from "./pages/Signup"
import Login from "./pages/Login"
import CreateListing from "./pages/CreateListing"
import Listings from './pages/Listings.jsx'
import Home from './pages/Home.jsx'
import { Navigate } from 'react-router-dom'
import { BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/register' element={<Signup />}></Route>
          <Route path='/' element={<Home />}></Route>
          <Route path='/listings' element={<Listings />}></Route>
          <Route path='/login' element={<Login />}></Route>
          <Route path='/create-listing' element={<CreateListing />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
