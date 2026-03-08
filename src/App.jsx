import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Categories from './components/Categories';
import Campaigns from './components/Campaigns';
import DonationInKind from './components/DonationInKind';
import WhyThisMatters from './components/WhyThisMatters';
import MediaGallery from './components/MediaGallery';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="App font-sans bg-bg-light">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <Campaigns />
        <WhyThisMatters />
        <Stats />
        <DonationInKind />
        <MediaGallery />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
