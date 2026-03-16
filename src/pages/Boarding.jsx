import Header from '../components/Header'
import Footer from '../components/Footer'
import '../styles/services.css'

export default function Boarding() {
    return (
        <>
            <Header />

            <section className="service-info">
                <div className="service-content">
                    <div className="img">
                        <img src="/img/hero.png" alt="Happy Pet" />
                    </div>
                    <div className="content">
                        <h3>Pet Boarding Services</h3>
                        <p>Browse through available pet boarding with flexible prices!</p>
                    </div>
                </div>
            </section>

            <section className="services">
                <h1 className="heading">Available Pet Boarding</h1>
                <div className="box-container">
                    <div className="box">
                        <i className="fa-solid fa-user"></i>
                        <h3>The Pet Lounge</h3>
                        <p>Cozy pet house in Borivali, Mumbai</p>
                        <p>
                            <strong>₹450/hour</strong>
                        </p>
                        <a href="/#/booking" className="btn">
                            Connect
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-user"></i>
                        <h3>Paw Monitor</h3>
                        <p>Boarding facility in Kandivali, Mumbai</p>
                        <p>
                            <strong>₹400/hour</strong>
                        </p>
                        <a href="/#/booking" className="btn">
                            Connect
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-user"></i>
                        <h3>Care House</h3>
                        <p>Look after your pets in Goregaon, Mumbai</p>
                        <p>
                            <strong>₹500/hour</strong>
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
