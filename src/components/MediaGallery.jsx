import React from 'react';
import { motion } from 'framer-motion';

const MediaGallery = () => {
    const images = [
        'https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=600&auto=format&fit=crop', // White Cow close up
        'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?q=80&w=600&auto=format&fit=crop', // Group of cows
        'https://images.unsplash.com/photo-1563201469-6dc7eafec74c?q=80&w=600&auto=format&fit=crop', // Cow feeding
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop', // Farm
    ];

    return (
        <section className="bg-white overflow-hidden">

            {/* --- Video Gallery Section --- */}
            <div className="relative py-16">
                {/* Decorative Peacock Feather Background (Using a soft radial gradient as placeholder/substitute if image is missing) */}
                <div
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-10 pointer-events-none bg-no-repeat bg-right bg-contain"
                    style={{ backgroundImage: 'url("https://cdn.pixabay.com/photo/2016/11/14/04/14/peacock-feather-1822557_960_720.png")' }}
                />

                <div className="container relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">

                        {/* Video Player Side */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="w-full lg:w-3/5"
                        >
                            <div className="relative aspect-video bg-black rounded-2xl shadow-2xl overflow-hidden group cursor-pointer border-4 border-white">
                                {/* Placeholder for YouTube Embed */}
                                <img
                                    src="https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=1000&auto=format&fit=crop"
                                    alt="Video Thumbnail"
                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition duration-300"
                                />

                                {/* Play Button Overlay */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition duration-300">
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M5 3L19 12L5 21V3Z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Text Side */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="w-full lg:w-2/5"
                        >
                            <h2 className="text-3xl font-bold text-primary mb-6">Video Gallery</h2>
                            <p className="text-text-dark font-medium mb-4">
                                The journey of our Gaushala and the rescues it has done, cannot be just told through words alone.
                            </p>
                            <p className="text-text-light mb-8 leading-relaxed">
                                We have compiled a section of videos where we take you to the journey of the starting of our trust. It encompasses the hardships our founders went through to make this possible. It shows how much we and our volunteers love cows.
                            </p>
                            <button className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-primary-hover transition-colors">
                                View More Video
                            </button>
                        </motion.div>

                    </div>
                </div>
            </div>


            {/* --- Image Gallery Section --- */}
            <div className="py-16 bg-gray-50 border-t border-gray-100">
                <div className="container">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl mt-10 font-bold text-primary inline-block relative">
                            Image Gallery
                            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-primary rounded-full"></span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {images.map((img, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-200"
                            >
                                <img
                                    src={img}
                                    alt={`Gallery ${index + 1}`}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

        </section>
    );
};

export default MediaGallery;
