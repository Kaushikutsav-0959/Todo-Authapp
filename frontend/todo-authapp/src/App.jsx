import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  const { token } = useAuth();
  console.log("TOKEN IN APP:", token);
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
        <Route path='/login' element={!token ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path='/register' element={<Register />} />
        <Route path='/dashboard' element={token ? <Dashboard /> : <Navigate to="/login"/>} />
      </Routes>
    </div>
  )
}

export default App;