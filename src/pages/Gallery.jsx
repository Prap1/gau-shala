import React from 'react';

const Gallery = () => {
    // Array of mock image URLs for the gallery
    const images = [
        "https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1596733430284-f7437764b1a9?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1592534571932-1598fbe8e4fc?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1621245785055-1f9db6fc08e0?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1605333118903-e18e3bc4921b?q=80&w=800&auto=format&fit=crop",
    ];

    return (
        <div className="pt-32 pb-16 min-h-screen">
            <div className="container">
                <h1 className="heading-lg">Image Gallery</h1>
                <p className="text-muted">A glimpse into the daily life, rescue missions, and the souls we care for.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {images.map((src, index) => (
                        <div key={index} className="group relative aspect-square overflow-hidden rounded-xl shadow-sm bg-gray-100 cursor-pointer">
                            <img
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                                <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium">View Image</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Gallery;
