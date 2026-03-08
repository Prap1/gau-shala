import React from 'react';
import { motion } from 'framer-motion';
import { Plus, HeartPulse, Truck, Heart } from 'lucide-react';

const reasons = [
    {
        icon: Plus,
        title: 'Free Treatment',
        desc: 'Free medical care for injured cows & animals',
        color: 'text-green-600',
        bg: 'bg-green-100'
    },
    {
        icon: HeartPulse,
        title: 'Modern Care',
        desc: 'Advanced surgery & recovery facilities',
        color: 'text-blue-600',
        bg: 'bg-blue-100'
    },
    {
        icon: Truck,
        title: '24x7 Rescue',
        desc: 'Ambulance service available day & night',
        color: 'text-purple-600',
        bg: 'bg-purple-100'
    },
    {
        icon: Heart,
        title: '100% Donation',
        desc: 'Every rupee goes directly for Gau Sewa',
        color: 'text-red-600',
        bg: 'bg-red-100'
    }
];

const WhyThisMatters = () => {
    return (
        <section className="section-padding bg-gray-50 relative overflow-hidden">
            {/* Abstract Background simple pattern */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#f2552a 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="container relative z-10">
                <div className="text-center mb-16">
                    <h2 className="heading-lg inline-block relative">
                        Why <span className="text-primary">This Matters</span>
                        <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-primary rounded-full"></span>
                    </h2>
                    <p className="text-text-dark font-medium mt-6">
                        Your small contribution creates a big impact in providing food, shelter, and medical care to cows in need.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row items-center justify-between gap-12 pb-28">

                    {/* Left Cards */}
                    <div className="flex-1 flex flex-col gap-6 w-full lg:w-auto">
                        {reasons.slice(0, 2).map((reason, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-start gap-4 hover:shadow-lg transition-shadow"
                            >
                                <div className={`p-4 rounded-lg flex-shrink-0 ${reason.bg}`}>
                                    <reason.icon className={reason.color} size={32} />
                                </div>
                                <div className="flex-1 pr-4">
                                    <h3 className="text-primary font-bold text-lg mb-1">{reason.title}</h3>
                                    <p className="text-text-light text-sm leading-relaxed">{reason.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Central Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex-shrink-0 relative order-first lg:order-none mb-8 lg:mb-0"
                    >
                        {/* Using a placeholder SVG cow or high quality transparent PNG if available. Using an unsplash image with rounded corners as fallback */}
                        <div className="w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-8 border-white shadow-2xl relative z-10 mx-auto">
                            <img
                                src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=800&auto=format&fit=crop"
                                alt="Rescued Cow"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative circle behind */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] md:w-[420px] md:h-[420px] bg-primary/10 rounded-full z-0 blur-2xl"></div>
                    </motion.div>

                    {/* Right Cards */}
                    <div className="flex-1 flex flex-col gap-6 w-full lg:w-auto">
                        {reasons.slice(2, 4).map((reason, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-start gap-4 hover:shadow-lg transition-shadow"
                            >
                                <div className={`p-4 rounded-lg flex-shrink-0 ${reason.bg}`}>
                                    <reason.icon className={reason.color} size={32} />
                                </div>
                                <div>
                                    <h3 className="text-primary font-bold text-lg mb-1">{reason.title}</h3>
                                    <p className="text-text-light text-sm leading-relaxed">{reason.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default WhyThisMatters;
