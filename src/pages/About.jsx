import '../styles/about.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About() {
    return (
        <>
            <Header />

            <section className="about">
                <div className="about1">
                    <h2>About Pawsome Care</h2>
                    <div className="content">
                        <p>
                            Pawsome Care is dedicated to connecting pet owners with trusted, verified pet sitters and care providers.
                            We believe every pet deserves the best care and attention.
                        </p>
                        <p>Our mission is to make pet care accessible, affordable, and reliable for every pet owner.</p>
                        <a href="/#/services" className="btn">
                            Explore Services
                        </a>
                    </div>
                </div>

                <div className="about1">
                    <h2>Why Choose Us?</h2>
                    <div className="content">
                        <p>✓ Verified and trusted pet sitters</p>
                        <p>✓ Easy booking process</p>
                        <p>✓ Real-time updates and photos</p>
                        <p>✓ Affordable pricing</p>
                        <p>✓ 24/7 customer support</p>
                        <a href="/#/services" className="btn">
                            Learn More
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}
