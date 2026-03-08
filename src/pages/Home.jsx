import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Categories from '../components/Categories';
import Campaigns from '../components/Campaigns';
import DonationInKind from '../components/DonationInKind';
import WhyThisMatters from '../components/WhyThisMatters';
import MediaGallery from '../components/MediaGallery';

const Home = () => {
    return (
        <main>
            <Hero />
            <Categories />
            <Campaigns />
            <WhyThisMatters />
            <Stats />
            <DonationInKind />
            <MediaGallery />
        </main>
    );
};

export default Home;
