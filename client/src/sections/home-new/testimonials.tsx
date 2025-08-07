import LogoText from '@/components/logo-text'
import Testimonials from '@/components/testimonials';
import React from 'react'

const TestimonialsSection = () => {
    return (
        <div className='bg-lightGray py-[60px]'>
            <div>
                <LogoText title='TESTIMONIALS' text='Words From Our Customers' />
            </div>

            {/* Testimonials */}
            <div className='mt-[124px]'>
                <Testimonials />
            </div>
        </div>
    )
}

export default TestimonialsSection;