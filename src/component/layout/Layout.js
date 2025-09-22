import React from 'react'
import Headers from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
    <Headers />
    <div className='container my-4 my-container'>
    <Outlet />
    </div>
    <Footer />
    </>
  )
}
