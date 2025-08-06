import React from 'react'
import { CustomButton } from '@/components/custom-button';
const AuthButtons = () => {
    return (
        <div className='flex gap-[10px]'>

            <CustomButton variant='outlined' className={'py-3 px-[50px]'}>Sign Up</CustomButton>
            <CustomButton className={'py-3 px-[61px]'}>Login</CustomButton>

        </div>
    )
}

export default AuthButtons;