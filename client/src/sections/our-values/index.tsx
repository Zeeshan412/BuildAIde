import LogoText from '@/components/logo-text'
import React from 'react'
import image1 from '@/assets/image/image1.jpg';
import image2 from '@/assets/image/image2.jpg';
import image3 from '@/assets/image/image3.jpg';
import { estimate, rotate, saveTime } from '@/assets/svg';
const OurValues = () => {

    const data = [
        {
            bgImage: image1,
            title: "Estimate Smarter",
            text: "Ballpark costs in minutes using AI",
            icon: estimate
        }, {
            bgImage: image2,
            title: "Save Time",
            text: "Generate quotes, bids, and timelines automatically",
            icon: saveTime
        }, {
            bgImage: image3,
            title: "Maximize ROI",
            text: "Compare renovations and prioritize high-return upgrades",
            icon: rotate
        }
    ]
    return (
        <div className='bg-lightGray pt-[54px] pb-[110px] padding-container'>
            <div className='flex flex-col items-center'>
                <LogoText text='Our values' />
                <p className='text-royalBlue text-[20px] font-bold md:text-[36px]'>Built for Smarter Projects</p>
            </div>

            <div className='flex flex-col lg:flex-row justify-center gap-[48px] mt-[47px] '>
                {
                    data.map((item) => (
                        <div className='relative sm:w-[370px] md:w-[659px] h-[508px] duration-300 cursor-pointer rounded-[57px] border border-yellow overflow-hidden'>
                            <img className='h-full w-full object-cover rounded-[57px]' src={item.bgImage} alt={item.title} />
                            <div className='absolute inset-0 hover:bg-[#1D3679]/50 z-10 p-[33px]'>
                                <div className='absolute right-5 top-5 py-[18px] px-[22px] bg-royalBlue rounded-[25px]'>
                                    <img className='h-[60px] w-[60px]' src={item.icon} alt={item.title} />
                                </div>
                                <div className='absolute bottom-[15px] left-0 right-0 h-[150px] z-[50] p-[28px] mx-[33px] bg-white rounded-[27px]'>
                                    <p className='text-[20px] font-semibold'>{item.title}</p>
                                    <p className='text-dimGray text-base'>{item.text}</p>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default OurValues