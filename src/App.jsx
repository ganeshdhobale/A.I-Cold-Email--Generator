import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"; 
import { Toaster } from 'react-hot-toast' 
import { useAuth } from './context/AuthContext.jsx'
import Signup from './pages/Signup'
import Login from './pages/Login'
import VerifyOTP from './pages/VerifyOtp'
import LandingPage from './pages/LandingPage'


function App() {
  const { user, loading } = useAuth()
 if(loading){
  
  return <p>Loading...</p>
  }

  return (
    <Router>
      <Toaster position="top-right">
        <Routes>
          <Route path="/" element ={<LandingPage />} />
          <Route path ="/login" element = {user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path ="/signup" element = {user ? <Navigate to="/dashboard" /> : <Signup />} />
          <Route path ="/verify-otp" element = {user ? <Navigate to="/dashboard" /> : <VerifyOTP />} />
        </Routes>
      </Toaster>
    </Router>
  )
}

export default App
