
import { Link } from 'react-router-dom'

const NavBar = () => {
    return (
        <div className="sticky top-0 z-50">

            <div className="bg-black text-white text-center py-2 text-xs">
                FREE SHIPPING ON ORDERS OVER $75
            </div>

            <nav className="bg-white px-3 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-sm">

                <Link
                    to="/"
                    className="text-xl sm:text-2xl font-black tracking-tight"
                >
                    FASHION NOVA
                </Link>

                <div className="flex flex-wrap justify-center gap-x-4 gap-y-3 sm:gap-6 text-xs sm:text-sm font-semibold">



                    <Link to="/new-in" className="hover:text-gray-500">NEW IN</Link>

                    <Link to="/clothing" className="hover:text-gray-500">CLOTHING</Link>

                    <Link to="/jeans" className="hover:text-gray-500">JEANS</Link>

                    <Link to="/dresses" className="hover:text-gray-500">DRESSES</Link>

                </div>

            </nav>

        </div>
    )
}

export default NavBar
