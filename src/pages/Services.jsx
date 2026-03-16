import '../styles/services.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Services() {
    return (
        <>
            <Header />

            <section className="service-info">
                <div className="service-content">
                    <div className="img">
                        <img src="/img/hero.png" alt="Happy Pet" />
                    </div>
                    <div className="content">
                        <h3>Pets Are Our Best Friends</h3>
                        <p>
                            They never talk about themselves but listen to you while you talk about yourself, and keep up an
                            appearance of being interested in the conversation.
                        </p>
                    </div>
                </div>
            </section>

            <section className="services">
                <h1 className="heading">Our Services</h1>
                <div className="box-container">
                    <div className="box">
                        <i className="fa-solid fa-couch"></i>
                        <h3>Pet Sitting</h3>
                        <p>Many sitters with facilities for your pets!</p>
                        <a href="/#/sitting" className="btn">
                            Learn More
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-house-circle-check"></i>
                        <h3>Pet Boarding</h3>
                        <p>Safe, loving space for your pet while you're away.</p>
                        <a href="/#/boarding" className="btn">
                            Learn More
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-dog"></i>
                        <h3>Pet Walking</h3>
                        <p>Happy paws, healthy walks!</p>
                        <a href="/#/walking" className="btn">
                            Learn More
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-shield-cat"></i>
                        <h3>Drop-in Visits</h3>
                        <p>Big love—because every visit counts!</p>
                        <a href="/#/visits" className="btn">
                            Learn More
                        </a>
                    </div>

                    <div className="box">
                        <i className="fa-solid fa-shop"></i>
                        <h3>External Services</h3>
                        <p>Services closest to you!</p>
                        <a href="/#/eservices" className="btn">
                            Learn More
                        </a>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}
