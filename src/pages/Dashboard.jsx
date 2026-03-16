import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/style.css'

export default function Dashboard() {
    const [userInfo, setUserInfo] = useState({ name: '', email: '', initials: 'PC' })
    const [location, setLocation] = useState('')
    const [pincode, setPincode] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        fetchUserData()
    }, [])

    const fetchUserData = async () => {
        const token = localStorage.getItem('token')
        if (!token) {
            navigate('/login')
            return
        }

        try {
            const response = await fetch('/dashboard', {
                method: 'GET',
                headers: { Authorization: 'Bearer ' + token }
            })

            if (!response.ok) throw new Error('Failed to fetch user data')

            const data = await response.json()
            if (data.user) {
                const initials = data.user.name
                    .split(' ')
                    .map((word) => word[0])
                    .join('')
                    .toUpperCase()
                setUserInfo({
                    name: data.user.name,
                    email: data.user.email,
                    initials: initials
                })
            }
        } catch (err) {
            console.error('Error:', err)
            navigate('/login')
        }
    }

    const saveLocation = () => {
        if (location && pincode) {
            alert('Location saved!')
        } else {
            alert('Please fill in all fields')
        }
    }

    const petprofile = () => {
        navigate('/petprofile')
    }

    const logout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
        <div className="dashboard-container">
            <link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;700&display=swap" rel="stylesheet" />
            <div className="container">
                <div className="logo">
                    <img src="/img/pcare_logo.png" alt="Pet Logo" />
                </div>
                <h2>Welcome to Pawsome Care</h2>
                <div className="profile-circle" id="userInitials">
                    {userInfo.initials}
                </div>
                <div className="user-info">
                    <span id="userFullName">{userInfo.name}</span>
                    <span id="userEmail">{userInfo.email}</span>
                </div>

                <div className="input-group">
                    <label htmlFor="location">My Location</label>
                    <input
                        type="text"
                        id="location"
                        name="location"
                        placeholder="Enter your location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="pincode">PINCODE</label>
                    <input
                        type="text"
                        id="pincode"
                        name="pincode"
                        placeholder="Enter your PINCODE"
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value)}
                    />
                </div>
                <button className="save-btn" onClick={saveLocation}>
                    Save Location
                </button>

                <button className="pet-btn" onClick={petprofile}>
                    Add a pet
                </button>
                <br />
                <br />

                <button className="logout-btn" onClick={logout}>
                    Logout
                </button>
                <footer>&copy; 2025 Pawsome Care. All Rights Reserved.</footer>
            </div>

            <style>{`
        * {
          box-sizing: border-box;
        }
        .dashboard-container {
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
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 400px;
          text-align: center;
        }
        .logo {
          margin-bottom: 15px;
        }
        .logo img {
          width: 60px;
        }
        h2 {
          font-size: 24px;
          margin-bottom: 10px;
          color: #333;
        }
        .user-info {
          margin-bottom: 20px;
        }
        .user-info span {
          display: block;
          font-size: 16px;
          color: #444;
        }
        .profile-circle {
          width: 60px;
          height: 60px;
          background: #ff973c;
          color: #fff;
          font-weight: bold;
          font-size: 1.5em;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 0 auto 20px;
        }
        .input-group {
          margin-bottom: 15px;
          text-align: left;
        }
        .input-group label {
          font-size: 14px;
          color: #333;
          display: block;
          margin-bottom: 5px;
        }
        .input-group input {
          width: 100%;
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
        }
        .save-btn {
          background: #4caf50;
          color: white;
          border: none;
          padding: 10px;
          border-radius: 10px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s ease;
          width: 100%;
          margin-bottom: 10px;
        }
        .save-btn:hover {
          background: #45a049;
        }

        .pet-btn {
          background: #4caf50;
          color: white;
          border: none;
          padding: 12px;
          border-radius: 10px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s ease;
          width: 100%;
        }
        
        .pet-btn:hover {
          background: #45a049;
        }
        
        .logout-btn {
          background: #e85c50;
          color: white;
          border: none;
          padding: 12px;
          border-radius: 10px;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s ease;
          width: 100%;
        }
       
        .logout-btn:hover {
          background: #e56f64;
        }

        footer {
          margin-top: 25px;
          font-size: 14px;
          color: #777;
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
