import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/style.css'

export default function Signup() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [message, setMessage] = useState('')
    const navigate = useNavigate()

    const togglePassword = () => {
        setShowPassword(!showPassword)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const nameTrimmed = name.trim()
        const emailTrimmed = email.trim()

        if (!nameTrimmed || !emailTrimmed || !password) {
            setMessage('Please fill in all fields')
            return
        }

        try {
            const response = await fetch('/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: nameTrimmed, email: emailTrimmed, password })
            })

            const data = await response.json()
            setMessage(data.message)

            if (response.ok) {
                setTimeout(() => navigate('/login'), 2000)
            }
        } catch (err) {
            setMessage('Something went wrong. Try again.')
        }
    }

    return (
        <div className="signup-container">
            <div className="container">
                <div className="logo">
                    <img src="/img/pcare_logo.png" alt="Pet Logo" />
                </div>
                <h2>Signup</h2>
                <form onSubmit={handleSubmit} noValidate>
                    <input
                        type="text"
                        id="name"
                        placeholder="Full Name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="email"
                        id="email"
                        placeholder="Email Address"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <div className="password-wrapper">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="password"
                            placeholder="Password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <span className="toggle-password" onClick={togglePassword}>
                            {showPassword ? '🙈' : '👁️'}
                        </span>
                    </div>

                    <button type="submit">Sign Up as Owner</button>
                    <button type="submit">Sign Up as Sitter</button>
                </form>
                <p>
                    Already have an account? <a href="/#/login">Login here</a>
                </p>
                <p id="signupMessage" style={{ color: message.includes('success') ? 'green' : 'red' }}>
                    {message}
                </p>
            </div>
            <link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;700&display=swap" rel="stylesheet" />
            <style>{`
        * {
          box-sizing: border-box;
        }

        .signup-container {
          font-family: 'Urbanist', sans-serif;
          margin: 0;
          padding: 0;
          background: url('/img/pet-bg.jpg') no-repeat center center/cover;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
        }

        .container {
          background: rgba(255, 255, 255, 0.95);
          padding: 40px 30px;
          border-radius: 20px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
          width: 100%;
          max-width: 360px;
          text-align: center;
        }

        .logo img {
          width: 60px;
          margin-bottom: 15px;
        }

        h2 {
          margin: 0 0 20px;
          color: #333;
          font-size: 24px;
          font-weight: 700;
        }

        input {
          width: 100%;
          margin: 10px 0;
          padding: 12px 14px;
          border: 1px solid #ccc;
          border-radius: 10px;
          font-size: 15px;
        }

        .password-wrapper {
          position: relative;
        }

        .password-wrapper input {
          padding-right: 40px;
        }

        .toggle-password {
          position: absolute;
          top: 50%;
          right: 12px;
          transform: translateY(-50%);
          cursor: pointer;
          font-size: 18px;
          color: #ff973c;
        }

        button {
          width: 100%;
          padding: 12px;
          background-color: #e85c50;
          color: #fff;
          border: none;
          border-radius: 10px;
          font-size: 16px;
          margin-top: 15px;
          transition: background-color 0.3s, transform 0.2s;
          cursor: pointer;
        }

        button:hover {
          background-color: #e56f64;
          transform: scale(1.03);
        }

        p {
          margin-top: 15px;
          font-size: 14px;
          color: #444;
        }

        a {
          color: #ff973c;
          text-decoration: none;
          font-weight: 500;
        }

        a:hover {
          text-decoration: underline;
        }

        @media (max-width: 400px) {
          .container {
            padding: 30px 20px;
            border-radius: 15px;
          }
        }
      `}</style>
        </div>
    )
}
