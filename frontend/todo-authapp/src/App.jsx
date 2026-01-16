import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
// import Login from './pages/Login.jsx';
// import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';

function App() {
  const { token } = useAuth();
  return (
    <div>
      <h1>Bla bla bla</h1>
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register />} />
        <Route path='/' element={token ? <Dashboard /> : <Navigate to={'/login'}/>} />
      </Routes>
      </BrowserRouter>
      </div>
  )
}

export default App;