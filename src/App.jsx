import React, { useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import ChatBox from './components/ChatBox'
import Credits from './pages/Credits'
import Community from './pages/Community'
import { assets } from './assets/assets'
import './assets/prism.css'
import Loading from './pages/Loading'
import Login from './pages/Login' // প্রয়োজন অনুযায়ী পাথ ঠিক রাখুন (যেমন ./components/Login)
import { useAppContext } from './context/AppContext'

const App = () => {
  const { user } = useAppContext()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { pathname } = useLocation()

  if (pathname === '/loading') return <Loading />

  return (
    <div className="h-screen w-full overflow-hidden dark:bg-linear-to-b dark:from-[#242124] dark:to-[#000000] dark:text-white">
      {!isMenuOpen && (
        <img
          src={assets.menu_icon}
          alt="Menu"
          className="fixed top-3 left-3 z-30 w-8 h-8 cursor-pointer md:hidden"
          onClick={() => setIsMenuOpen(true)}
        />
      )}

      {user ? (
        <div className="flex h-full w-full">
          <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
          <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden">
            <Routes>
              <Route path="/" element={<ChatBox />} />
              <Route path="/credits" element={<Credits />} />
              <Route path="/community" element={<Community />} />
            </Routes>
          </div>
        </div>
      ) : (
        <div className="bg-linear-to-b from-[#242124] to-[#000000] flex items-center justify-center h-screen w-screen">
          <Login />
        </div>
      )}
    </div>
  )
}

export default App