import React from 'react';
import { motion } from 'framer-motion';

const kindDonations = [
    {
        title: 'Adopt Cow',
        image: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?q=80&w=600&auto=format&fit=crop',
        description: 'Support our cause by donating medical & food to save many more gauvansh by...',
    },
    {
        title: 'Gaudan',
        image: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?q=80&w=600&auto=format&fit=crop', // Needs a grass/farm image ideally
        description: 'Gou grass Seva is considered as one of the most revered services. Your donation will help to feed...',
    },
    {
        title: 'Land',
        image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop', // Farmland image
        description: 'Considering the number of cows coming to the gaushala, land is needed for new gaushala....',
    },
    {
        title: 'Mobile Clinic',
        image: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?q=80&w=600&auto=format&fit=crop', // Ambulance/Truck placeholder
        description: 'Help us reach injured and sick cows faster with our 24x7 mobile veterinary clinic units...',
    },
    {
        title: 'Medicine',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600&auto=format&fit=crop', // Pills placeholder
        description: 'Provide essential life-saving medicines and surgical equipment for our veterinary hospital...',
    },
    {
        title: 'Shelter Building',
        image: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?q=80&w=600&auto=format&fit=crop', // Shed placeholder
        description: 'Help us build robust sheds and shelters to protect rescued cows from extreme weather...',
    }
];

const DonationInKind = () => {
    return (
        <section className="section-padding bg-bg-light">
            <div className="container">
                <h2 className="heading-lg">Donation In Kind</h2>
                <p className="text-muted max-w-2xl mx-auto">
                    We do not ask for money, we ask for your support, that support can be in the form of supplies, food, medicines, money and time.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {kindDonations.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col items-center text-center p-6 border border-dashed border-gray-300"
                        >
                            <div className="w-full h-48 mb-6 overflow-hidden rounded-lg">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <h3 className="text-xl font-bold text-text-dark mb-3">{item.title}</h3>
                            <p className="text-text-light text-sm mb-4 leading-relaxed line-clamp-3">
                                {item.description}
                            </p>

                            <button className="text-primary font-bold hover:text-primary-hover transition-colors mt-auto">
                                Read More
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DonationInKind;
