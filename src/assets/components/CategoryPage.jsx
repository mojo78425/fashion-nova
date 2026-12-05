
import { useState } from 'react'
import ProductCard from './ProductCard'
import holidayDealsBanner from './holiday-deals-banner.png'
import fashionNovaBanner from './fashionnova-banner.png'
import holidayGiftingBanner from './holiday-gifting-banner.png'
import shopByCategory from './shop-by-category.png'
import saleBanner from './sale-banner.png'



const categoryTilesByPage = {
    Clothing: [
        {
            name: 'Going Out',
            image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Birthday',
            image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Cocktail',
            image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Formal',
            image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Office',
            image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=80',
        },
    ],

    Jeans: [
        {
            name: 'Skinny Jeans',
            image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Wide Leg Jeans',
            image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Straight Leg',
            image: 'https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Ripped Jeans',
            image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Denim Styles',
            image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=400&q=80',
        },
    ],

    Dresses: [
        {
            name: 'Mini Dresses',
            image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Maxi Dresses',
            image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Party Dresses',
            image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Bodycon Dresses',
            image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80',
        },
        {
            name: 'Evening Dresses',
            image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=80',
        },
    ],
}


const sizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL']
const colors = [
    { name: 'Black', color: '#000000' },
    { name: 'Blue', color: '#5089b5' },
    { name: 'White', color: '#ffffff' },
    { name: 'Pink', color: '#e58ab6' },
    { name: 'Brown', color: '#795b43' },
    { name: 'Red', color: '#e34d45' },
    { name: 'Yellow', color: '#eeee73' },
    { name: 'Green', color: '#559b48' },
    { name: 'Grey', color: '#aaaaaa' },
    { name: 'Purple', color: '#9561b3' },
    { name: 'Orange', color: '#e99b4c' },
    { name: 'Gold', color: '#d7b64e' },
]

const CategoryPage = ({
    title,
    products,
    showBanner = false,
    showSidebar = true
}) => {
    const [search, setSearch] = useState('')
    const [selectedSize, setSelectedSize] = useState('')
    const [selectedColor, setSelectedColor] = useState('')
    const [sortBy, setSortBy] = useState('featured')
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
    const categoryTiles = categoryTilesByPage[title] || categoryTilesByPage.Clothing

    const filteredProducts = products
        .filter((product) =>
            product.name.toLowerCase().includes(search.toLowerCase())
        )
        .sort((a, b) => {
            if (sortBy === 'low') return a.price - b.price
            if (sortBy === 'high') return b.price - a.price
            if (sortBy === 'name') return a.name.localeCompare(b.name)
            return a.id - b.id
        })

    const firstFour = filteredProducts.slice(0, 4)
    const remainingProducts = filteredProducts.slice(4)

    return (
        <section className="w-full bg-white text-black">

            {/* Main Category Layout */}
            <div className="flex flex-col md:flex-row">

                {/* LEFT FILTER SIDEBAR */}
                {showSidebar && (
                    <aside className={`${mobileFiltersOpen ? 'block' : 'hidden'} md:block w-full md:w-[280px] shrink-0 px-4 sm:px-6 py-6 md:py-8 md:border-r border-gray-100 md:sticky md:top-[136px] md:self-start md:h-[calc(100vh-136px)] md:overflow-y-auto`}>

                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-sm font-semibold">Refine by</h2>
                            <span className="text-sm text-gray-500">
                                {filteredProducts.length} products
                            </span>
                        </div>

                        {/* Search */}
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder={`Search within ${title}...`}
                            className="w-full border-b border-gray-300 py-3 text-sm outline-none focus:border-black mb-8"
                        />

                        {/* Holiday Deals */}
                        <div className="mb-8">
                            <div className="flex justify-between items-center mb-5">
                                <h3 className="font-semibold text-base">
                                    Holiday Deals 🎁
                                </h3>
                                <span>−</span>
                            </div>

                            <label className="flex items-center gap-3 text-sm cursor-pointer">
                                <input type="checkbox" className="w-5 h-5 accent-black" />
                                Shop Deals
                            </label>
                        </div>

                        {/* Sizes */}
                        <div className="mb-8">
                            <div className="flex justify-between items-center mb-5">
                                <h3 className="font-semibold text-base">Size</h3>
                                <span>−</span>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() =>
                                            setSelectedSize(
                                                selectedSize === size ? '' : size
                                            )
                                        }
                                        className={`border py-3 text-sm rounded-md transition ${selectedSize === size
                                            ? 'bg-black text-white border-black'
                                            : 'border-gray-200 hover:border-black'
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>

                            <button className="underline text-sm mt-5">
                                View More
                            </button>
                        </div>

                        {/* Colors */}
                        <div className="mb-8">
                            <div className="flex justify-between items-center mb-5">
                                <h3 className="font-semibold text-base">Colors</h3>
                                <span>−</span>
                            </div>

                            <div className="grid grid-cols-2 gap-y-5">
                                {colors.map((item) => (
                                    <button
                                        key={item.name}
                                        onClick={() =>
                                            setSelectedColor(
                                                selectedColor === item.name
                                                    ? ''
                                                    : item.name
                                            )
                                        }
                                        className="flex items-center gap-3 text-sm text-left"
                                    >
                                        <span
                                            className={`w-6 h-6 rounded-full border ${selectedColor === item.name
                                                ? 'ring-2 ring-black ring-offset-2'
                                                : 'border-gray-300'
                                                }`}
                                            style={{ backgroundColor: item.color }}
                                        />
                                        {item.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Clear selections */}
                        <button
                            onClick={() => {
                                setSearch('')
                                setSelectedSize('')
                                setSelectedColor('')
                                setSortBy('featured')
                            }}
                            className="text-sm underline font-semibold"
                        >
                            Clear all filters
                        </button>
                    </aside>
                )}

                {/* RIGHT PRODUCT CONTENT */}
                <main className="flex-1 min-w-0 px-4 md:px-6 py-6">

                    {/* Category Image Row */}
                    {/* Mobile Filter Button */}
                    {showSidebar && (
                        <button
                            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                            className="md:hidden w-full border border-gray-300 py-3 mb-6 text-sm font-semibold"
                        >
                            {mobileFiltersOpen ? 'CLOSE FILTERS −' : 'FILTER PRODUCTS +'}
                        </button>
                    )}

                    {/* Category Image Row */}
                    <div className="flex gap-2 overflow-x-auto mb-8 md:mb-10 pb-2">
                        {categoryTiles.map((tile) => (
                            <div
                                key={tile.name}
                                className="min-w-[125px] sm:min-w-0 flex-1 text-center cursor-pointer"
                            >
                                <img
                                    src={tile.image}
                                    alt={tile.name}
                                    className="w-full h-[140px] sm:h-[180px] md:h-[220px] object-cover"
                                />
                                <p className="text-sm mt-3 font-medium">
                                    {tile.name}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Breadcrumb and Sorting */}
                    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 mb-6">

                        <div className="flex items-center gap-3 text-sm">
                            <span className="text-gray-500">Women</span>
                            <span className="text-gray-400">›</span>
                            <span className="text-gray-500">Clothing</span>
                            <span className="text-gray-400">›</span>
                            <span className="font-semibold">
                                Women's {title}
                            </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                            <label htmlFor="sort-products" className="font-medium">
                                SORT BY
                            </label>

                            <select
                                id="sort-products"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="border border-gray-200 px-3 py-2 outline-none"
                            >
                                <option value="featured">Featured</option>
                                <option value="low">Price: Low to High</option>
                                <option value="high">Price: High to Low</option>
                                <option value="name">Name</option>
                            </select>

                            <span className="hidden sm:inline text-gray-500">
                                SHOW
                            </span>
                            <span className="border border-gray-200 px-3 py-2">
                                {filteredProducts.length}
                            </span>
                        </div>
                    </div>

                    {/* First Four Products */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-2 sm:gap-x-3 gap-y-6 sm:gap-y-8">
                        {firstFour.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>

                    {/* New In Banner */}
                    {showBanner && (
                        <div className="my-12 w-full">
                            <img
                                src={fashionNovaBanner}
                                alt="Fashion Nova campaign"
                                className="block w-full h-auto"
                            />
                        </div>
                    )}
                    {/* Holiday Deals Banner */}
                    {showBanner && (
                        <div className="my-12 w-full">
                            <img
                                src={holidayDealsBanner}
                                alt="Fashion Nova Holiday Deals"
                                className="block w-full h-auto"
                            />
                        </div>
                    )}
                    {/* Holiday Gifting Banner */}
                    {showBanner && (
                        <div className="my-12 w-full">
                            <img
                                src={holidayGiftingBanner}
                                alt="Fashion Nova The Art of Gifting"
                                className="block w-full h-auto"
                            />
                        </div>
                    )}
                    {/* Shop By Category Banner */}
                    {showBanner && (
                        <div className="my-12 w-full">
                            <img
                                src={shopByCategory}
                                alt="Fashion Nova Shop By Category"
                                className="block w-full h-auto"
                            />
                        </div>
                    )}
                    {/* 60-80% OFF Sale Banner */}
                    {showBanner && (
                        <div className="my-12 w-full">
                            <img
                                src={saleBanner}
                                alt="Fashion Nova 60-80% Off Sale"
                                className="block w-full h-auto"
                            />
                        </div>
                    )}

                    {/* Remaining Products */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-2 md:gap-x-3 gap-y-8 mt-8">
                        {remainingProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>

                    {filteredProducts.length === 0 && (
                        <p className="text-center py-20 text-gray-500">
                            No products found.
                        </p>
                    )}

                </main>
            </div>
        </section>
    )
}

export default CategoryPage
