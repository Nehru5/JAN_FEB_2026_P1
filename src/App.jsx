import React from 'react'
import Home from './pages/Home'
import AddStudent from './pages/AddStudent'
import ViewStudent from './pages/ViewStudent'
import { Routes, Route } from 'react-router-dom'
const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/addstudent' element={<AddStudent/>}/>
        <Route path='/viewstudent' element={<ViewStudent/>}/>
      </Routes>
    </>
  )
}

export default App