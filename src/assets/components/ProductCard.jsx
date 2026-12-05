
import { useState } from 'react'

const sizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '1X', '2X', '3X']

const ProductCard = ({ product }) => {
    const [selectedSize, setSelectedSize] = useState('')

    return (
        <div className="group w-full cursor-pointer">

            {/* Product Images */}
            <div className="relative overflow-hidden bg-gray-100">

                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-[260px] sm:h-[340px] md:h-[480px] object-cover transition-opacity duration-500"
                />

                {product.hoverImage && (
                    <img
                        src={product.hoverImage}
                        alt={`${product.name} alternate view`}
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                )}

                {/* Add to Bag Size Panel */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/95 p-2 sm:p-3 shadow-lg opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">

                    <p className="font-semibold text-sm mb-3">
                        Add to Bag
                    </p>

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-1 sm:gap-2">
                        {sizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`py-2 text-xs font-medium border transition ${selectedSize === size
                                    ? 'bg-black text-white border-black'
                                    : 'bg-white text-black border-gray-200 hover:border-black'
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>

                    {selectedSize && (
                        <p className="text-xs text-gray-600 mt-3">
                            Selected size: {selectedSize}
                        </p>
                    )}

                </div>

            </div>

            {/* Product Details */}
            <div className="pt-4 pb-6">
                <h3 className="text-xs sm:text-sm md:text-base font-semibold uppercase tracking-wide">
                    {product.name}
                </h3>

                <p className="text-sm text-gray-700 mt-2">
                    ${Number(product.price).toFixed(2)}
                </p>

                <p className="text-[11px] sm:text-xs text-gray-500 mt-2 leading-relaxed">
                    {product.description}
                </p>
            </div>

        </div>
    )
}

export default ProductCard
