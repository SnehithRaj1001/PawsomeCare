import '../styles/style.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home() {
    return (
        <>
            <Header />

            <section className="home">
                <div className="home-content">
                    <h3>Pawsome Care</h3>
                    <p className="desc">
                        We Care <span> For Your Pets</span>
                    </p>
                    <p>
                        Welcome to Pawsome Care, where we provide you with various means to take care of your pets. We connect you
                        with sitters willing to sit, board and look after your dogs and cats, walk them and more...
                    </p>
                    <a href="/#/about" className="btn">
                        About Us
                    </a>
                </div>
            </section>

            <section className="icons-container">
                <div className="icons">
                    <i className="fa-solid fa-users"></i>
                    <h3>Trustable</h3>
                    <p>Verified Sitters </p>
                </div>

                <div className="icons">
                    <i className="fa-solid fa-dog"></i>
                    <h3>Comfort</h3>
                    <p>Boarding and Walking</p>
                </div>

                <div className="icons">
                    <i className="fa-solid fa-bed"></i>
                    <h3>Preffered Location</h3>
                    <p>Messaging and Filtering</p>
                </div>

                <div className="icons">
                    <i className="fa-solid fa-house-medical-flag"></i>
                    <h3>Nearby Serives</h3>
                    <p>Shops, clinics and salons</p>
                </div>
            </section>

            <section className="review">
                <h1 className="heading">
                    Client's <span>Reviews</span>
                </h1>
                <div className="box-container">
                    <div className="box">
                        <h3>Xavier</h3>
                        <p className="job">Client</p>
                        <div className="stars">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star-half-alt"></i>
                        </div>
                        <p className="text">
                            "I found the perfect pet sitter for my Labrador within minutes! The booking process was seamless, and the
                            sitter provided daily updates with pictures. Highly recommend!"
                        </p>
                    </div>
                    <div className="box">
                        <h3>Francis</h3>
                        <p className="job">Client</p>
                        <div className="stars">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star-half-alt"></i>
                        </div>
                        <p className="text">
                            "Good experience overall! The sitter was friendly and professional, but I wish there were more
                            last-minute availability options"
                        </p>
                    </div>
                    <div className="box">
                        <h3>John</h3>
                        <p className="job">Client</p>
                        <div className="stars">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star-half-alt"></i>
                        </div>
                        <p className="text">
                            "This website made it super easy to find a sitter for my two dogs. The reviews and background checks
                            helped me choose the right one. Excellent service!"
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    )
}
