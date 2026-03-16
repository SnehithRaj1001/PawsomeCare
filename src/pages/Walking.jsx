import Header from '../components/Header'
import Footer from '../components/Footer'
import '../styles/services.css'

export default function Walking() {
    return (
        <>
            <Header />

            <section className="service-info">
                <div className="service-content">
                    <div className="img">
                        <img src="/img/hero.png" alt="Happy Pet" />
                    </div>
                    <div className="content">
                        <h3>Pet Walking Services</h3>
                        <p>Browse through available pet walkers with reasonable prices!</p>
                    </div>
                </div>
            </section>

            <section className="services">
                <h1 className="heading">Available Pet Walkers</h1>
                <div className="box-container">
                    <div className="box">
                        <i className="fa-solid fa-user"></i>
                        <h3>Sama Shah</h3>
                        <p>Walk your dog in Malad, Mumbai</p>
                        <p>
                            <strong>₹300/hour</strong>
                        </p>
                        <a href="/#/booking" className="btn">
                            Connect
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-user"></i>
                        <h3>Dinesh Kohli</h3>
                        <p>Trustable pet walker in Dahisar, Mumbai</p>
                        <p>
                            <strong>₹400/hour</strong>
                        </p>
                        <a href="/#/booking" className="btn">
                            Connect
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-user"></i>
                        <h3>Fatima Shaikh</h3>
                        <p>Cat stroller in Borivali, Mumbai</p>
                        <p>
                            <strong>₹450/hour</strong>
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
