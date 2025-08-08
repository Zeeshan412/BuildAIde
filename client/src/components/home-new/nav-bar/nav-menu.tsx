import React from 'react'
import { Link } from 'wouter'

const NavMenu = () => {
    const menu = [
        {
            link: '/',
            name: 'Home'
        }, {
            link: '/about',
            name: 'About Us'
        }, {
            link: '/contact',
            name: 'Contact Us'
        }, {
            link: '/tools',
            name: 'Tools'
        },
    ]
    return (
        <div className='flex gap-[88px]'>
            {
                menu.map(({ link, name }) => (
                    <Link className={'text-darkGray hover:text-royalBlue font-semibold text-base duration-500'} href={link}>{name}</Link>
                ))
            }
        </div>
    )
}

export default NavMenu