import React from 'react'
import Img from '../assets/header_logo.png'
import first from '../assets/first.png'
import second from '../assets/second.png'

const Header = () => {
  return (
    <header className='h-[100px] shadow-[0px_0px_2px_0.4px_gray]'>
        <div className='w-[1200px] mx-auto'>
            <nav>
                <ul className='flex items-center h-[100px] justify-between'>
                    <li><a className='text-gray-600 font-sans' href="#">О нас</a></li>
                    <li><a className='text-gray-600 font-sans' href="#">Спецпредложения</a></li>
                    <li><a className='text-gray-600 font-sans' href="#">Консультации</a></li>
                    <li><a className='text-gray-600 font-sans text-[30px] font-[500]' href="#">abenland</a></li>
                    <li><a className='text-gray-600 font-sans' href="#">Разработки</a></li>
                    <li><a className='text-gray-600 font-sans' href="#">Контакты</a></li>
                    <li><a className='text-gray-600 font-sans' href="#"><img className='w-[150px]' src={Img} alt="" /></a></li>
                </ul>
            </nav>
        </div>
    </header>
  )
}

export default Header
