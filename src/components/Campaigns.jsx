import React from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp } from 'lucide-react';

const campaigns = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=2070&auto=format&fit=crop',
        title: 'Purnima Donation for Gau Mata',
        raised: 100000,
        donors: 6258,
        goal: 500000,
        tag: 'Purnima'
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?q=80&w=2070&auto=format&fit=crop',
        title: 'Amavasya Special Seva',
        raised: 100000,
        donors: 7836,
        goal: 200000,
        tag: 'Amavasya'
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=2070&auto=format&fit=crop',
        title: 'Ekadashi Medical Help',
        raised: 1000,
        donors: 15727,
        goal: 100000,
        tag: 'Ekadashi'
    }
];

const Campaigns = () => {
    return (
        <section className="section-padding bg-bg-light">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {campaigns.map((camp, index) => (
                        <motion.div
                            key={camp.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-3xl overflow-hidden shadow-md group hover:shadow-2xl transition-all duration-500 max-w-md w-full mx-auto"
                        >
                            <div className="relative h-[250px] overflow-hidden">
                                <img
                                    src={camp.image}
                                    alt={camp.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full font-bold text-primary text-sm shadow-sm">
                                    {camp.tag}
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-4 text-text-dark group-hover:text-primary transition-colors">
                                    {camp.title}
                                </h3>

                                <div className="flex flex-wrap justify-between items-center gap-y-2 mb-2 text-sm font-semibold">
                                    <span className="flex items-center gap-1 text-text-light"><TrendingUp size={16} /> ₹{camp.raised} Raised</span>
                                    <span className="flex items-center gap-1 text-text-light"><Users size={16} /> {camp.donors} Donors</span>
                                </div>

                                {/* Progress Bar */}
                                <div className="w-full h-2 bg-gray-100 rounded-full mb-6 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${(camp.raised / camp.goal) * 100}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-primary"
                                    />
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full bg-primary text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-primary-hover transition-colors"
                                >
                                    Donate Now
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

        </section>
    );
};

export default Campaigns;
