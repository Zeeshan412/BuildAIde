import { buildAI2 } from '@/assets/svg'
import React from 'react'

const LogoText = ({ text }: { text: string }) => {
    return (
        <div className='flex items-center gap-[10px]'>
            <img src={buildAI2} alt="buildAI" />
            <p className='font-semibold text-base'>{text}</p>
        </div>
    )
}

export default LogoText