import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Welcome to the Vacation Management System</h1>
      <p>Manage your vacations efficiently and effortlessly.</p>
      <a href="/vacations">Go to Vacations Page</a>
      <br />
      <a href="/add-vacation">Add a New Vacation</a>
    </>
  )
}

export default App
