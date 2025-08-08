import React from 'react'
import SocialInfo from '../social-info';
import NavBar from '../nav-bar';
import Logo from '@/components/logo';
import { menu } from '@/assets/svg';

const Header = () => {
    return (
        <div className='pt-[30px] lg:pt-[54px] '>
            <div className='hidden xl:flex flex-col'>
                <SocialInfo />
                <NavBar />
            </div>
            <div className='flex xl:hidden items-center justify-between'>
                <Logo />
                <div>
                    <img src={menu} alt='menu' />
                </div>
            </div>
        </div>
    )
}

export default Header;