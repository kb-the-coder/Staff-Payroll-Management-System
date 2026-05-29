import React from 'react'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import Register from './Pages/Register'
import NotFound from './Pages/NotFound'
import Pannel from './Layout/Pannel'
import Department from './Components/Department'
import Staff from './Components/Staff'
import Payroll from './Components/Payroll'
import Report from './Components/Report'

const App = () => {
  return (
    <div>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Pannel />}>
            <Route index element={<Department />} />
            <Route path="staff" element={<Staff />} />
            <Route path="payroll" element={<Payroll />} />
            <Route path="report" element={<Report />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App