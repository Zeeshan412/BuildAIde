import LogoText from '@/components/logo-text'
import React from 'react';
import {
    volume,
    hand,
    setting,
    upArrow,
    downArrow
} from '@/assets/svg/index';
import OurWorkCard from '@/components/our-work-card';

const OurWorkProcess = () => {

    const data = [
        {
            icon: hand,
            title: 'Choose Your Mode',
            text: 'Select Professional mode for advanced contractor tools or Homeowner mode for simplified planning features.'
        },
        {
            icon: setting,
            title: 'Describe Your Project',
            text: 'Input your project details, location, and requirements. Our AI understands natural language descriptions.'
        },
        {
            icon: volume,
            title: 'Get AI Insights',
            text: 'Receive instant estimates, timelines, permit requirements, and personalized recommendations.'
        }
    ];

    return (
        <div className='padding-container pt-[120px] pb-[70px]'>
            <div className="text-center mb-12">
                <div className="flex justify-center mb-[13px]">
                    <LogoText text={'How It Works'} title='Our Work Process' />
                </div>
            </div>

            <div className='relative flex flex-col lg:flex-row justify-center mt-[70px] lg:mt-[54px] gap-20'>
                {
                    data.map((item, index) => (
                        <div className='relative' key={index}>
                            <OurWorkCard item={item} index={index} />
                        </div>
                    ))
                }

                {/* Arrow between card 1 and card 2 */}
                {/* <img
                    className='absolute hidden lg:flex top-[120px] left-[calc(33.33%+20px)] transform translate-x-2'
                    src={downArrow}
                    alt='BuildAI'
                /> */}

                {/* Arrow between card 2 and card 3 */}
                {/* <img
                    className='absolute hidden lg:flex top-[120px] left-[calc(66.66%+20px)] transform translate-x-2'
                    src={upArrow}
                    alt='BuildAI'
                /> */}
            </div>
        </div>
    )
}

export default OurWorkProcess;