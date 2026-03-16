import { useState, useEffect } from 'react'

export default function Header() {
    const [userInitials, setUserInitials] = useState(null)

    useEffect(() => {
        fetchUserData()
    }, [])

    const fetchUserData = async () => {
        const token = localStorage.getItem('token')
        if (!token) return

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
                setUserInitials(initials)
            }
        } catch (error) {
            console.error('Error fetching user data:', error)
        }
    }

    return (
        <header className="header">
            <div className="brand">
                <img src="/img/pcare_logo.png" alt="P Care" height="50px" width="50px" className="logo" />
                <span className="logo-text">PawsomeCare</span>
            </div>

            <nav className="navbar">
                <a href="/#/">Home</a>
                <a href="/#/services">Services</a>
                <a href="/#/about">About Us</a>
                <a href="/#/contact">Contact Us</a>
                <a href="/#/dashboard" style={{ textDecoration: 'none' }} className="user-profile">
                    <div id="profileSection">
                        {userInitials ? (
                            <div className="profile-icon">{userInitials}</div>
                        ) : (
                            <img src="/img/user.png" className="user-logo" height="40px" width="40px" alt="user logo" />
                        )}
                    </div>
                </a>
            </nav>
        </header>
    )
}
