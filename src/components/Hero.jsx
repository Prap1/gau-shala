import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
    {
        image: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=2070&auto=format&fit=crop', // Beautiful Cow image
        title: 'आपकी सहयोग, किसी मासूम हाथ में किताब और आँखों में सपने दे सकता है।',
        subtitle: 'Nurture cows, support education, feed the hungry.',
    },
    {
        image: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?q=80&w=2070&auto=format&fit=crop', // Gaushala image
        title: 'Protecting Our Sacred Cows',
        subtitle: 'Join us in providing a safe haven for Abandoned and Ill cows.',
    }
];

const Hero = () => {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

    useEffect(() => {
        const timer = setInterval(nextSlide, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-[100vh] w-full overflow-hidden">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                >
                    <div className="absolute inset-0 bg-black/40 z-10" />
                    <img
                        src={slides[current].image}
                        alt="Hero Background"
                        className="w-full h-full object-cover"
                    />
                </motion.div>
            </AnimatePresence>

            <div className="container relative z-20 h-full flex items-center">
                <div className="max-w-[800px] mt-16 md:mt-0">
                    <motion.h1
                        key={`title-${current}`}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-4 md:mb-6"
                    >
                        {slides[current].title}
                    </motion.h1>
                    <motion.p
                        key={`subtitle-${current}`}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        className="text-lg md:text-xl text-white/90 mb-8 max-w-[600px]"
                    >
                        {slides[current].subtitle}
                    </motion.p>
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <button className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-primary-hover transition-all hover:scale-105 w-full sm:w-auto text-center">
                            Donate to Campaign
                        </button>
                        <button className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:bg-white/20 transition-all w-full sm:w-auto text-center">
                            Learn More
                        </button>
                    </motion.div>
                </div>
            </div>

            {/* Controls */}
            <div className="absolute bottom-10 right-10 z-30 flex gap-4">
                <button
                    onClick={prevSlide}
                    className="p-3 rounded-full glass-effect text-white hover:bg-primary transition-all"
                >
                    <ChevronLeft size={32} />
                </button>
                <button
                    onClick={nextSlide}
                    className="p-3 rounded-full glass-effect text-white hover:bg-primary transition-all"
                >
                    <ChevronRight size={32} />
                </button>
            </div>

            {/* Slider Progress */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 z-30">
                <motion.div
                    key={current}
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 6, ease: 'linear' }}
                    className="h-full bg-primary"
                />
            </div>
        </section>
    );
};

export default Hero;
