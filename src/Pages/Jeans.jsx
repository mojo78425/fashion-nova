import CategoryPage from '../assets/components/CategoryPage'
import products from '../data/Product'

function Jeans() {
    return (
        <CategoryPage
            title="Jeans"
            products={products.jeans}
            showSidebar={true}
        />
    )
}

export default Jeans