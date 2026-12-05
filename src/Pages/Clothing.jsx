import CategoryPage from '../assets/components/CategoryPage'
import products from '../data/Product'

function Clothing() {
    return (
        <CategoryPage
            title="Clothing"
            products={products.clothing}
            showSidebar={true}
        />
    )
}

export default Clothing