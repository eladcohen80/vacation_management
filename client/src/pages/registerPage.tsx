import { useState } from 'react'
import  { useNavigate } from 'react-router-dom'

export default function Register() {
    const  [firstname, setFirstname] = useState('')
    const  [lastname, setLastname] = useState('')
    const  [email, setEmail] = useState('')
    const  [password, setPassword] = useState('')
    const navigate = useNavigate()

    const handleRegister = async () => {
        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ firstname, lastname, email, password })
            })

            if (response.ok) {
                navigate('/login')
            } else {
                console.error('Failed to register')
            }
        } catch (error) {
            console.error(error)
        }
    }
    
    return (
        <div>
            <h1>Register</h1>
            <input
                type="text"
                placeholder="First Name"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
            />
            <input
                type="text"
                placeholder="Last Name"
                value={lastname}
                onChange={(e) => setLastname(e.target.value)}
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={handleRegister}>Register</button>
        </div>
    )
}