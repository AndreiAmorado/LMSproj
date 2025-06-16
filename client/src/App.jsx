import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register'
import Login from './pages/Login'
import Navbar from './components/Navbar';
import './App.css'
import GoogleRedirect from './pages/GoogleRedirect';
import Home from './pages/Home';

function App() {

  return (
    <>
      <Router>
        <div className="App">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/google-login" element={<GoogleRedirect />} />
            
            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/" replace />} />
            
            {/* Catch all route - 404 */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
    </Router>
    </>
  )
}

export default App