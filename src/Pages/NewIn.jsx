import CategoryPage from '../assets/components/CategoryPage'
import products from '../data/Product'

function NewIn() {
    return (
        <CategoryPage
            title="New In"
            products={products.newIn}
            showBanner={true}
            showSidebar={false}
        />
    )
}

export default NewIn