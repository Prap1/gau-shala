import React from 'react';

const AboutUs = () => {
    return (
        <div className="pt-32 pb-16 min-h-screen">
            <div className="container">
                <h1 className="heading-lg">About Us</h1>
                <div className="bg-white rounded-2xl shadow-md p-8 text-lg text-text-dark leading-relaxed">
                    <p className="mb-6">
                        Welcome to Shree Jalaram Gau Seva Trust. We are dedicated to the welfare, rescue, and rehabilitation of abandoned, sick, and injured cows. Our mission is to provide a safe haven where these gentle beings can live out their lives with dignity, love, and proper medical care.
                    </p>
                    <p className="mb-6">
                        Driven by compassion and the rich cultural heritage that reveres the cow as a symbol of life and nourishment, our trust was founded to address the growing issue of stray and neglected cattle. We believe that every life matters, and working towards the betterment of animal welfare is our core responsibility.
                    </p>
                    <h3 className="text-2xl font-bold text-secondary mt-8 mb-4">Our Vision</h3>
                    <p className="mb-6">
                        To create a compassionate society where no cow is left to suffer on the streets, and all animals are treated with respect and kindness. We aim to establish a state-of-the-art facility to provide the highest standard of veterinary care and nutrition.
                    </p>
                    <h3 className="text-2xl font-bold text-secondary mt-8 mb-4">What We Do</h3>
                    <ul className="list-disc pl-6 space-y-2 mb-6 text-text-dark">
                        <li><strong>Rescue Operations:</strong> Operating rapid response teams to rescue injured and abandoned cows.</li>
                        <li><strong>Medical Care:</strong> Providing immediate veterinary treatment, surgeries, and post-operative care.</li>
                        <li><strong>Shelter & Nutrition:</strong> Ensuring clean shelters, specialized diets, and a peaceful environment.</li>
                        <li><strong>Awareness & Education:</strong> Educating the community about animal welfare and responsible ownership.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
