
import React from 'react'

const Hero = () => {
    return (
        <section className="relative w-full h-[380px] sm:h-[450px] md:h-[620px] overflow-hidden">

            <img
                src="https://cdn.sanity.io/images/0v989dzu/production/034ef31a37c92654f01d2f0f0a4d7df39dca9394-2880x1234.jpg?w=1920&q=100&crop=center&auto=format"
                alt="Fashion Nova collection"
                className="w-full h-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/20"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 sm:px-6">
                ...
            </div>
        </section>
    )
}

export default Hero
