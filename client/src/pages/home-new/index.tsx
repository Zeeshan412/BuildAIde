import ChooseUs from '@/sections/home-new/choose-use';
import EarlyAccess from '@/sections/home-new/early-access';
import Footer from '@/sections/home-new/footer';
import Hero from '@/sections/home-new/hero';
import OurWorkProcess from '@/sections/home-new/our-work-process';
import TestimonialsSection from '@/sections/home-new/testimonials';
import Testimonials from '@/sections/home-new/testimonials';
import WhatWeDo from '@/sections/home-new/what-we-do';
import OurStory from '@/sections/our-story';
import OurValues from '@/sections/our-values';
import React from 'react'

const Home = () => {
    return (
        <div>
            <Hero />
            <OurStory />
            <OurValues />
            <OurWorkProcess />
            <ChooseUs />
            <WhatWeDo />
            <TestimonialsSection />
            <EarlyAccess />
            <Footer />
        </div>
    )
}

export default Home;