export default function Footer() {
    return (
        <>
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
        </>
    )
}
