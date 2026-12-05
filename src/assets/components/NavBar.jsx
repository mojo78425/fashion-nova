
import { Link } from 'react-router-dom'

const NavBar = () => {
    return (
        <div className="sticky top-0 z-50">

            <div className="bg-black text-white text-center py-2 text-xs">
                FREE SHIPPING ON ORDERS OVER $75
            </div>

            <nav className="bg-white px-6 py-5 flex justify-between items-center shadow-sm">
                <Link to="/" className="text-2xl font-black tracking-tight">
                    FASHION NOVA
                </Link>

                <div className="flex gap-6 text-sm font-semibold">
                    <Link to="/">HOME</Link>
                    <Link to="/new-in">NEW IN</Link>
                    <Link to="/clothing">CLOTHING</Link>
                    <Link to="/jeans">JEANS</Link>
                    <Link to="/dresses">DRESSES</Link>
                </div>
            </nav>

        </div>
    )
}

export default NavBar
