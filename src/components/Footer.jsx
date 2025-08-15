import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-[#7C879D] h-[90px] shadow-[0px_0px_2px_0.1px_#E3E4E7]'>
      <div className='w-[1200px] mx-auto'>
        <nav className='h-[90px] flex items-center justify-between'>
          <ul className='flex gap-[80px] items-center'>
            <li><a className='text-[#FFFFFF] font-serif text-[37px]' href="#">abenland.</a></li>
            <li><a className='text-[#FFFFFF] text-[17px]' href="#">Лицензия</a></li>
            <li><a className='text-[#FFFFFF] text-[17px]' href="#">Пользовательское соглашение</a></li>
            <li><a className='text-[#FFFFFF] text-[17px]' href="#">Партнерам</a></li>
          </ul>
          <h2 className='text-[#FFFFFF] text-[17px]'>2021</h2>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
