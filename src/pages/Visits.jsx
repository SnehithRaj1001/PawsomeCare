import '../styles/style.css'

export default function Visits() {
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

            <section className="visits-container">
                <h1>Your Visits</h1>
                <p>Track your pet care visits</p>

                <div className="visits-list">
                    <div className="visit-card">
                        <h3>Pet Sitting - Max</h3>
                        <p>Date: 2025-01-15</p>
                        <p>Sitter: John Doe</p>
                        <p>Status: Completed</p>
                        <p>Rating: ⭐⭐⭐⭐⭐</p>
                    </div>

                    <div className="visit-card">
                        <h3>Dog Walking - Buddy</h3>
                        <p>Date: 2025-01-20</p>
                        <p>Sitter: Sarah Smith</p>
                        <p>Status: Completed</p>
                        <p>Rating: ⭐⭐⭐⭐☆</p>
                    </div>

                    <div className="visit-card">
                        <h3>Pet Boarding - Luna</h3>
                        <p>Date: 2025-02-05 to 2025-02-10</p>
                        <p>Sitter: Emily Johnson</p>
                        <p>Status: In Progress</p>
                    </div>
                </div>
            </section>

            <section className="footer">
                <div className="footer-content">
                    <img src="/img/pcare_logo.png" className="logo" />
                    <h3>
                        Pawsome <span>Care</span>
                    </h3>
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
            <section className="footer-bottom">
                <p>
                    copyright &copy;2025<a href="#"> Pawsome Care</a>
                </p>
            </section>

            <style>{`
        .visits-container {
          padding: 40px 20px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .visits-container h1 {
          text-align: center;
          color: #333;
          margin-bottom: 10px;
        }

        .visits-container > p {
          text-align: center;
          color: #666;
          margin-bottom: 30px;
        }

        .visits-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }

        .visit-card {
          background: #f5f5f5;
          border: 1px solid #ddd;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
        }

        .visit-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .visit-card h3 {
          color: #e85c50;
          margin-top: 0;
        }

        .visit-card p {
          color: #666;
          margin: 8px 0;
        }
      `}</style>
        </>
    )
}
