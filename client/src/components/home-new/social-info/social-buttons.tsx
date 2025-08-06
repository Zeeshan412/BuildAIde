import React from 'react'
import { facebook, twitter, instagram, linkedIn } from '@/assets/svg';
const SocialButtons = () => {

    const icons = [facebook, twitter, instagram, linkedIn];
    return (
        <div className='flex gap-4'>
            {
                icons.map((icon, index) => (
                    <div key={index} className="h-[30px] rounded-[7px] w-[30px] bg-royalBlue flex items-center justify-center">
                        <img className='h-[18px] w-[18px]' src={icon} alt={`social-${index}`} />
                    </div>
                ))
            }
        </div>
    )
}

export default SocialButtons;