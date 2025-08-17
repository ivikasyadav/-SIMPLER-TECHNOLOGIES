import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar';
import Signup from './Signup';
import UserCard from './UserCard';

function App() {
  const [count, setCount] = useState(0)
  const [userData, setUserData] = useState(null);

  return (
    <>
      <div className="bg-gray-100 min-h-screen">
        <Navbar />
        <Signup setUserData={setUserData} />
        {userData && <UserCard name={userData.fullName} email={userData.email} />}
      </div>
    </>
  )
}

export default App
