import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Heart, GraduationCap, UtensilsCrossed, Calendar } from 'lucide-react';

const categories = [
    { id: 'all', name: 'All', icon: Bell, color: '#e74c3c' },
    { id: 'gaushala', name: 'Gaushala', icon: Heart, color: '#2c3e50' },
    { id: 'education', name: 'Education', icon: GraduationCap, color: '#2c3e50' },
    { id: 'hunger', name: 'Hunger', icon: UtensilsCrossed, color: '#2c3e50' },
    { id: 'occasion', name: 'Occasion', icon: Calendar, color: '#2c3e50' },
];

const Categories = () => {
    const [active, setActive] = React.useState('all');

    return (
        <div className="py-12 bg-white">
            <div className="container">
                <h2 className="text-center text-primary font-bold text-2xl mb-2">Categories</h2>
                <p className="text-center text-text-light mb-8 font-medium">Campaigns Which Require Your Support.</p>

                <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActive(cat.id)}
                            className="group flex flex-col items-center gap-2 cursor-pointer"
                        >
                            <div className={`
                p-4 rounded-xl transition-all duration-300
                ${active === cat.id ? 'text-primary scale-110' : 'text-text-dark group-hover:text-primary'}
              `}>
                                <cat.icon size={32} strokeWidth={1.5} />
                            </div>
                            <span className={`
                font-bold transition-all duration-300
                ${active === cat.id ? 'text-primary border-b-2 border-primary' : 'text-text-dark'}
              `}>
                                {cat.name}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Categories;
