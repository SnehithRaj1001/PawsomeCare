import { useState } from 'react'
import '../styles/style.css'

export default function Booking() {
    const [appointmentDate, setAppointmentDate] = useState('')
    const [petName, setPetName] = useState('')
    const [instructions, setInstructions] = useState('')
    const [confirmationMsg, setConfirmationMsg] = useState('')

    const bookAppointment = () => {
        const confirmation = confirmationMsg

        if (appointmentDate && petName) {
            setConfirmationMsg(
                `Appointment scheduled on ${appointmentDate} for ${petName || 'your pet'}`
            )
        } else {
            setConfirmationMsg('Please select a date before booking.')
        }
    }

    return (
        <>
            <header className="header">
                <div className="brand">
                    <img src="/img/pcare_logo.png" alt="P Care" height="50px" width="50px" className="logo" />
                </div>
                <nav className="navbar">
                    <a href="/#/">Home</a>
                    <a href="/#/services">Services</a>
                    <a href="/#/about">About Us</a>
                    <a href="/#/contact">Contact Us</a>
                    <a href="/#/dashboard" style={{ textDecoration: 'none' }} className="user-profile">
                        <div id="profileSection">
                            <img src="/img/user.png" className="user-logo" height="40px" width="40px" alt="user logo" />
                        </div>
                    </a>
                </nav>
            </header>

            <section className="booking-container">
                <div className="sitter-details">
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <i className="fa-solid fa-user"></i>
                        <div className="sitter-info">
                            <h2>Priya Desai</h2>
                            <p>Sitting for all breeds in Dahisar, Mumbai</p>
                            <p>
                                <strong>₹300/hour</strong>
                            </p>
                            <p>Rating: ⭐⭐⭐⭐☆</p>
                        </div>
                    </div>
                </div>

                <div className="calendar-section">
                    <label htmlFor="appointmentDate">Select Appointment Date:</label>
                    <input
                        type="date"
                        id="appointmentDate"
                        required
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                    />

                    <label htmlFor="petName">Pet Name:</label>
                    <input
                        type="text"
                        id="petName"
                        placeholder="Enter your pet's name"
                        required
                        value={petName}
                        onChange={(e) => setPetName(e.target.value)}
                    />

                    <label htmlFor="instructions">Special Instructions:</label>
                    <textarea
                        id="instructions"
                        rows="4"
                        placeholder="Enter any specific instructions..."
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                    ></textarea>

                    <button onClick={bookAppointment}>Book Appointment</button>

                    {confirmationMsg && (
                        <div className="confirmation">
                            <i className="fa-solid fa-check-circle"></i> {confirmationMsg}
                        </div>
                    )}
                </div>
            </section>

            <section className="footer">
                <div className="footer-content">
                    <a href="/#/" className="logo">
                        <img src="/img/pcare_logo.png" height="80px" width="80px" alt="logo" />
                    </a>
                    <ul className="socials">
                        <li>
                            <a href="#">
                                <i className="fa fa-facebook"></i>
                            </a>
                        </li>
                        <li>
                            <a href="#">
                                <i className="fa fa-twitter"></i>
                            </a>
                        </li>
                        <li>
                            <a href="#">
                                <i className="fa-brands fa-google-plus-g"></i>
                            </a>
                        </li>
                        <li>
                            <a href="#">
                                <i className="fa fa-youtube"></i>
                            </a>
                        </li>
                        <li>
                            <a href="#">
                                <i className="fa fa-linkedin-square"></i>
                            </a>
                        </li>
                    </ul>
                </div>
            </section>

            <div className="footer-bottom">
                <p>
                    &copy; 2025 <a href="/#/">PawsomeCare</a>. All rights reserved.
                </p>
            </div>

            <style>{`
        body {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        .header {
          position: fixed;
          top: 0;
          width: 100%;
          z-index: 1000;
        }
        .booking-container {
          display: flex;
          flex-direction: row;
          padding: 120px 40px 40px 40px;
          gap: 40px;
          align-items: flex-start;
        }
        .sitter-details {
          max-width: 400px;
        }
        .sitter-details i {
          font-size: 60px;
          color: #e56f64;
        }
        .sitter-info {
          margin-left: 20px;
        }
        .sitter-info h2 {
          margin: 0;
        }
        .calendar-section {
          display: flex;
          flex-direction: column;
          gap: 15px;
          flex: 1;
          max-width: 500px;
        }
        .calendar-section input[type="date"],
        .calendar-section input[type="text"],
        .calendar-section textarea {
          width: 100%;
          padding: 12px;
          font-size: 16px;
          border: 1px solid #ccc;
          border-radius: 8px;
        }
        .calendar-section button {
          background-color: #e56f64;
          border: none;
          padding: 14px;
          font-size: 16px;
          color: white;
          border-radius: 10px;
          cursor: pointer;
        }
        .confirmation {
          margin-top: 30px;
          padding: 20px;
          border: 2px solid #28a745;
          background-color: #eafaf1;
          color: #155724;
          font-size: 18px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          max-width: 100%;
        }
        .confirmation i {
          color: #28a745;
          font-size: 15px;
        }
      `}</style>
        </>
    )
}
