import Header from '@/components/home-new/header';
import HeroImage from '@/assets/image/hero-image.png'
import React from 'react'
import HeroContent from '@/components/home-new/hero-content';

const Hero = () => {
    return (
        <div className='relative '>
            <div className='relative'>
                <img className='h-full w-full' src={HeroImage} height={'h-full w-full'} />
            </div>
            <div className='absolute top-0 padding-container bg-gradient-to-t from-royalBlue h-full w-full'>
                <Header />
                <HeroContent />
            </div>
        </div>
    )
}

export default Hero;