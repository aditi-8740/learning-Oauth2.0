import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  console.log(user?.name);
  const handleLogout = ()=>{
    localStorage.clear('user');
    localStorage.clear('token');
    navigate('/');
  }

  return (
    <div>
        <h1>Dashboard</h1>
        <p>Welcome {user?.name}, to your dashboard!</p> 
        <img src={user?.picture} alt={user?.name} />
        <p>your email: {user?.email}</p>
        <button onClick={handleLogout}>Logout</button>
    </div>
  )
}
