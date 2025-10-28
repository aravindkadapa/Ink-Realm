import { auth } from '../utils/firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
      alert('Logged in!')
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="bg-midnight text-parchment p-6">
      <h1 className="text-3xl font-serif mb-4">Login</h1>
      <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}
