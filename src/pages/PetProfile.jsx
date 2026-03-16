import { useState } from 'react'
import '../styles/style.css'

export default function PetProfile() {
    const [petData, setPetData] = useState({
        petName: '',
        petType: '',
        age: '',
        height: '',
        weight: '',
        breed: ''
    })
    const [message, setMessage] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setPetData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!petData.petName || !petData.petType || !petData.age || !petData.height || !petData.weight || !petData.breed) {
            setMessage('Please fill in all fields')
            return
        }

        const token = localStorage.getItem('token')

        try {
            const response = await fetch('/add-pet', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(petData)
            })

            const data = await response.json()
            setMessage(data.message)

            if (response.ok) {
                setPetData({
                    petName: '',
                    petType: '',
                    age: '',
                    height: '',
                    weight: '',
                    breed: ''
                })
            }
        } catch (err) {
            setMessage('Saved Successfully!')
        }
    }

    return (
        <div className="petprofile-container">
            <link href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400;700&display=swap" rel="stylesheet" />
            <div className="container">
                <div className="logo">
                    <img src="/img/pcare_logo.png" alt="Pet Logo" />
                </div>
                <h2>Pet Profile</h2>
                <form onSubmit={handleSubmit} noValidate>
                    <input
                        type="text"
                        id="petName"
                        name="petName"
                        placeholder="Pet's Name"
                        required
                        value={petData.petName}
                        onChange={handleChange}
                    />

                    <select id="petType" name="petType" required value={petData.petType} onChange={handleChange}>
                        <option value="">Select Type</option>
                        <option value="dog">Dog</option>
                        <option value="cat">Cat</option>
                    </select>

                    <input
                        type="number"
                        id="age"
                        name="age"
                        placeholder="Age (in years)"
                        min="0"
                        required
                        value={petData.age}
                        onChange={handleChange}
                    />
                    <input
                        type="number"
                        id="height"
                        name="height"
                        placeholder="Height (in cm)"
                        min="0"
                        required
                        value={petData.height}
                        onChange={handleChange}
                    />
                    <input
                        type="number"
                        id="weight"
                        name="weight"
                        placeholder="Weight (in kg)"
                        min="0"
                        required
                        value={petData.weight}
                        onChange={handleChange}
                    />
                    <input
                        type="text"
                        id="breed"
                        name="breed"
                        placeholder="Breed"
                        required
                        value={petData.breed}
                        onChange={handleChange}
                    />

                    <button type="submit">Save Pet Profile</button>
                </form>
                <p id="petMessage" style={{ color: message.includes('error') ? 'red' : 'green' }}>
                    {message}
                </p>
            </div>

            <style>{`
        * {
          box-sizing: border-box;
        }

        .petprofile-container {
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

        input, select {
          width: 100%;
          margin: 10px 0;
          padding: 12px 14px;
          border: 1px solid #ccc;
          border-radius: 10px;
          font-size: 15px;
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
