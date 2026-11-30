import { useState } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import './App.scss'
import NotFound from './pages/NotFound'
import DetailPage from './pages/DetailPage'
import DonePage from './pages/DonePage'
import CartPage from './pages/CartPage'
import MenuPage from './pages/Menupage'
import Header from './components/Header'



function App() {

  return (
    <>
    <Header/>
    <main className='content'>
      <Routes>
        <Route path='/' element={<MenuPage/>} />
        <Route path='/manu/:id' element={<DetailPage/>} />
        <Route path='/cart' element={<CartPage/>} />
        <Route path='/done' element={<DonePage/>} />
        <Route path='*' element={<NotFound/>} />
      </Routes>
    </main>

    </>
  )
}

export default App
