
import { Link } from 'react-router-dom'

const Footer = () => {
    const footerLink =
        "block text-sm text-gray-400 hover:text-white hover:translate-x-2 transition-all duration-300 w-fit"

    return (
        <footer className="bg-black text-white">

            {/* Main Footer */}
            <div className="max-w-[1500px] mx-auto px-6 md:px-12 py-14">

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div>
                        <h2 className="text-3xl font-black tracking-tight mb-4">
                            FASHION NOVA
                        </h2>

                        <p className="text-sm text-gray-400 leading-7 max-w-xs">
                            Discover the latest fashion trends and find
                            styles that make every moment stand out.
                        </p>

                        <Link
                            to="/"
                            className="inline-block mt-6 border border-white px-5 py-3 text-xs font-bold tracking-widest hover:bg-white hover:text-black transition duration-300"
                        >
                            EXPLORE COLLECTION
                        </Link>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="font-bold text-sm tracking-widest mb-6">
                            SHOP
                        </h3>

                        <div className="space-y-4">
                            <Link to="/" className={footerLink}>
                                New In — View Collection
                            </Link>

                            <Link to="/clothing" className={footerLink}>
                                Clothing — Shop Now
                            </Link>

                            <Link to="/jeans" className={footerLink}>
                                Jeans — Explore Styles
                            </Link>

                            <Link to="/dresses" className={footerLink}>
                                Dresses — View Details
                            </Link>
                        </div>
                    </div>

                    {/* Customer Care */}
                    <div>
                        <h3 className="font-bold text-sm tracking-widest mb-6">
                            CUSTOMER CARE
                        </h3>

                        <div className="space-y-4">
                            <a
                                href="https://www.fashionnova.com/pages/help-center"
                                target="_blank"
                                rel="noreferrer"
                                className={footerLink}
                            >
                                Contact Us — Get Help
                            </a>

                            <a
                                href="https://www.fashionnova.com/pages/faq"
                                target="_blank"
                                rel="noreferrer"
                                className={footerLink}
                            >
                                FAQs — View Answers
                            </a>

                            <a
                                href="https://www.fashionnova.com/pages/shipping-options"
                                target="_blank"
                                rel="noreferrer"
                                className={footerLink}
                            >
                                Shipping Information
                            </a>

                            <a
                                href="https://www.fashionnova.com/pages/returns"
                                target="_blank"
                                rel="noreferrer"
                                className={footerLink}
                            >
                                Returns — Learn More
                            </a>
                        </div>
                    </div>

                    {/* More Information */}
                    <div>
                        <h3 className="font-bold text-sm tracking-widest mb-6">
                            DISCOVER MORE
                        </h3>

                        <div className="space-y-4">
                            <a
                                href="https://www.fashionnova.com/"
                                target="_blank"
                                rel="noreferrer"
                                className={footerLink}
                            >
                                Official Website
                            </a>

                            <a
                                href="https://www.instagram.com/fashionnova/"
                                target="_blank"
                                rel="noreferrer"
                                className={footerLink}
                            >
                                Follow Fashion Nova
                            </a>

                            <Link to="/clothing" className={footerLink}>
                                View All Clothing
                            </Link>

                            <Link to="/dresses" className={footerLink}>
                                Discover More Styles
                            </Link>
                        </div>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="border-t border-gray-800 mt-14 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} FASHION NOVA. ALL RIGHTS RESERVED.
                    </p>

                    <Link
                        to="/"
                        className="text-xs font-semibold tracking-widest text-gray-400 hover:text-white transition"
                    >
                        BACK TO TOP ↑
                    </Link>

                </div>

            </div>
        </footer>
    )
}

export default Footer
