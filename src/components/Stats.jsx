import React from 'react';
import { motion } from 'framer-motion';

const stats = [
    {
        icon: 'https://cdn-icons-png.flaticon.com/512/3238/3238006.png', // Placeholder Cow family icon
        number: '1,25,000+',
        label: 'Animals Treated',
    },
    {
        icon: 'https://cdn-icons-png.flaticon.com/512/808/808076.png', // Placeholder Ambulance icon
        number: '30+',
        label: 'Ambulances in service',
    },
    {
        icon: 'https://cdn-icons-png.flaticon.com/512/3710/3710505.png', // Placeholder Doctor icon
        number: '50+',
        label: 'Veterinary doctors',
    },
    {
        icon: 'https://cdn-icons-png.flaticon.com/512/2622/2622288.png', // Placeholder Shelter icon
        number: '1,500+',
        label: 'Under Treatment',
    },
];

const Stats = () => {
    return (
        <section className="py-12 bg-white border-y border-gray-100">
            <div className="container">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex flex-col items-center justify-center p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow"
                        >
                            <img src={stat.icon} alt={stat.label} className="w-16 h-16 mb-4 object-contain opacity-80" />
                            <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-primary mb-1">{stat.number}</h3>
                            <p className="text-text-dark font-semibold text-center text-xs sm:text-sm md:text-base">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
