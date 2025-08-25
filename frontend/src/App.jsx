import { useState } from 'react';

import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from './ui/home/Home';
import NavBar from './ui/navigation/NavBar';
import Main from './ui/main/Main';
import Footer from './ui/footer/Footer';
import { ToastContainer } from 'react-toastify';
import Dashboard from './ui/main/Dashboard';
import { Button } from './components/ui/button';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className='flex flex-col min-h-screen bg-gray-800 text-gray-300'>
      <div className='flex-grow'>
        <NavBar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='main' element={<Main />}>
            {/* children */}
          </Route>
          <Route path='dashboard' element={<Dashboard />} />
        </Routes>
      </div>
      <Footer />
      <ToastContainer
        position='top-right'
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme='colored'
      />
    </div>
  );
}

export default App;
