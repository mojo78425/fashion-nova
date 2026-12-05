import CategoryPage from '../assets/components/CategoryPage'
import products from '../data/Product'

function Dresses() {
    return (
        <CategoryPage
            title="Dresses"
            products={products.dresses}
            showSidebar={true}
        />
    )
}

export default Dresses