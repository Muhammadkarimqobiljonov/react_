import React from 'react'
import first from '../assets/first.png'
import second from '../assets/second.png'
import first_1 from '../assets/first_2.png'
import second_2 from '../assets/second_3.png'
import section_1 from '../assets/section_1.png'
import section_2 from '../assets/section_3.png'
import section_3 from '../assets/section_4.png'
import section_4 from '../assets/section_2.png'

const Main = () => {
  return (
    <main>
      <div className='w-[1200px] mx-auto'>
        <div className='flex justify-between mt-[45px] mb-[70px]'>
          <div>
            <img className='w-[900px] h-[400px] cursor-pointer' src={first} alt="" />
          </div>
          <div>
            <img className='w-[270px] h-[400px] cursor-pointer' src={second} alt="" />
          </div>
        </div>

        <h2 className='text-[30px] text-gray-500'>Основные услуги</h2>
        <div className='flex mt-[20px] justify-between mb-[100px]'>
          <div>
            <img className='h-[600px] w-[550px] cursor-pointer' src={first_1} alt="" />
          </div>
          <div>
            <img className='h-[600px] w-[600px] cursor-pointer' src={second_2} alt="" />
          </div>
        </div>
      </div>

      <div className='bg-[#7C879D] h-[1200px] w-[100%]'>
        <div className='w-[1200px] mx-auto'>
          <h2 className='text-gray-200 text-[30px] pt-[60px]'>Блог</h2>

          <div className='flex justify-between mt-[20px]'>
            <div>
              <img className='h-[600px] w-[770px]' src={section_1} alt="" />
            </div>

            <div>
              <img className='h-[600px] w-[400px]' src={section_4} alt="" />
            </div>
          </div>

          <div className='flex justify-between mt-[40px]'>
            <div>
              <img className='h-[350px]' src={section_2} alt="" />
            </div>

            <div>
              <img className='w-[770px] h-[350px]' src={section_3} alt="" />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Main
