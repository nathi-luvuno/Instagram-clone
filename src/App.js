import { useState } from 'react';
import { Navigate, Routes, Route } from "react-router-dom";
import RightSidebar from './components/layout/RightSidebar';
import { LeftSidebar } from './components/layout/LeftSidebar';
import Home from './components/home';
import Login from './components/login';

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className='app'>
      <LeftSidebar />
      <RightSidebar />
      
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path='/home' element={<Home />} />
        <Route path="/login" element={<Login />}></Route>
      </Routes>
    </div>
  )
}

export default App;
