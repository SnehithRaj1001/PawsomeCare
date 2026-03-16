import Header from '../components/Header'
import Footer from '../components/Footer'
import '../styles/services.css'

export default function Sitting() {
    return (
        <>
            <Header />

            <section className="service-info">
                <div className="service-content">
                    <div className="img">
                        <img src="/img/hero.png" alt="Happy Pet" />
                    </div>
                    <div className="content">
                        <h3>Pet Sitting Services</h3>
                        <p>Browse through available pet sitters with flexible prices!</p>
                    </div>
                </div>
            </section>

            <section className="services">
                <h1 className="heading">Available Pet Sitters</h1>
                <div className="box-container">
                    <div className="box">
                        <i className="fa-solid fa-user"></i>
                        <h3>Ritika Sharma</h3>
                        <p>Experienced sitter in Andheri, Mumbai</p>
                        <p>
                            <strong>₹350/hour</strong>
                        </p>
                        <a href="/#/booking" className="btn">
                            Connect
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-user"></i>
                        <h3>Akash Mehta</h3>
                        <p>Sitting services in Borivali, Mumbai</p>
                        <p>
                            <strong>₹400/hour</strong>
                        </p>
                        <a href="/#/booking" className="btn">
                            Connect
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-user"></i>
                        <h3>Priya Desai</h3>
                        <p>Sitting for all breeds in Dahisar, Mumbai</p>
                        <p>
                            <strong>₹300/hour</strong>
                        </p>
                        <a href="/#/booking" className="btn">
                            Connect
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}
