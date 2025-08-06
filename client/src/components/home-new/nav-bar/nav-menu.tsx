import React from 'react'
import { Link } from 'wouter'

const NavMenu = () => {
    const menu = [
        {
            link: '',
            name: 'Home'
        }, {
            link: '',
            name: 'About Us'
        }, {
            link: '',
            name: 'Contact Us'
        }, {
            link: '',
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