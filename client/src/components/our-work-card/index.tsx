import { dots} from '@/assets/svg'
import React from 'react'

const OurWorkCard = ({ item, index }: any) => {
    return (
        <div className='flex flex-col items-center justify-center'>


            <div className='relative bg-royalBlue rounded-[43px] border border-yellow p-[49px]'>

                <img src={item.icon} alt='BuildAI' />
                <div className='absolute border-4 bg-royalBlue -right-4 -top-4 border-white  rounded-full p-2 h-[54px] w-[54px] flex items-center justify-center'>
                    <p className='text-yellow'>0{index + 1}</p>
                </div>

                {
                    index === 0 && (
                        <img className='absolute -top-20 -left-20 -z-10' src={dots} alt='BuildAI' />
                    )
                }

                {
                    index === 2 && (
                        <img className='absolute -bottom-20 -right-20 -z-10' src={dots} alt='BuildAI' />
                    )
                }
            </div>

            <div className='text-center mt-[30px] space-y-2'>
                <p className='text-[20px] font-semibold text-darkGray'>{item.title}</p>
                <p className='text-base text-dimGray w-[332px]'>{item.text}</p>
            </div>
        </div>
    )
}

export default OurWorkCard