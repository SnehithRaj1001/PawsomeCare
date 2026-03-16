import Header from '../components/Header'
import Footer from '../components/Footer'
import '../styles/services.css'

export default function ExternalServices() {
    return (
        <>
            <Header />

            <section className="service-info">
                <div className="service-content">
                    <div className="img">
                        <img src="/img/hero.png" alt="Happy Pet" />
                    </div>
                    <div className="content">
                        <h3>Pet Services Near You</h3>
                        <p>Browse through available pet services in your locality!</p>
                    </div>
                </div>
            </section>

            <section className="services">
                <h1 className="heading">External Pet Services</h1>
                <div className="box-container">
                    <div className="box">
                        <i className="fa-solid fa-scissors"></i>
                        <h3>Pet Salons</h3>
                        <a
                            href="https://www.google.co.in/search?q=pet+salon+near+me"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                        >
                            Browse
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-shop"></i>
                        <h3>Pet Store</h3>
                        <a
                            href="https://www.google.co.in/search?q=pet+store+near+me"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                        >
                            Browse
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-hospital"></i>
                        <h3>Veterinary Doctors</h3>
                        <a
                            href="https://www.google.co.in/search?q=veterinary+doctor+near+me"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn"
                        >
                            Browse
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}
