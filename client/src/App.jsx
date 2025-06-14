import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register'
import Login from './pages/Login'
import Navbar from './components/Navbar';
import './App.css'

function App() {

  return (
    <>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            
            {/* Catch all route - 404 */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          <h1>Hello World</h1>
        </div>
    </Router>
    </>
  )
}

export default App