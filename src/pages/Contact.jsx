import { useState } from 'react'
import '../styles/contact.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch('https://formspree.io/f/xeogqkan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })

            if (response.ok) {
                alert('Message sent successfully!')
                setFormData({ name: '', email: '', message: '' })
            }
        } catch (err) {
            alert('Failed to send message')
        }
    }

    return (
        <>
            <Header />

            <section className="contact">
                <h1 className="heading">Contact Us</h1>
                <div className="box-container">
                    <div className="box">
                        <i className="fa-solid fa-headphones"></i>
                        <p className="center">People can Live Chat with our support</p>
                        <a href="#" className="btn">
                            Support
                        </a>
                    </div>
                    <div className="box">
                        <i className="fa-regular fa-envelope"></i>
                        <p className="center">Use this Email to send us about the problem faced at xyz@gmail.com</p>
                    </div>
                    <div className="box">
                        <i className="fa-solid fa-phone"></i>
                        <p className="center">Toll-Free Number: +1800 200 300 400</p>
                    </div>
                </div>
            </section>

            <div className="contact-form-container">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="message">Message</label>
                    <textarea
                        id="message"
                        name="message"
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    ></textarea>

                    <input type="submit" value="Send Message" />
                </form>
            </div>

            <Footer />
        </>
    )
}
