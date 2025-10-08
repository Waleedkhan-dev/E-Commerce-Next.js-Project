import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

const Artical = () => {
  return (
    <div className=' w-full min-h-screen py-4 '>
      <div className=' mx-auto'>
        <div className='bg-white   overflow-hidden'>
          <div className='flex flex-col lg:flex-row'>
            <div className='lg:w-1/2 relative'>
              <div className='aspect-[4/3] lg:h-full relative'>
                <Image
                  src='/images/home.jpg'
                  alt='Modern living room with orange chair and geometric rug'
                  fill
                  className='object-cover'
                  sizes='(max-width: 1024px) 100vw, 50vw'
                />
              </div>
            </div>

            <div className='lg:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-[#F3F5F7]'>
              <div className='mb-6'>
                <span className='inline-block text-center text-blue-600  text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wide'>
                  SALE UP TO 35% OFF
                </span>
              </div>

              <h2 className='text-3xl md:text-4xl  font-poppins font-medium text-[40px] leading-[44px] tracking-[-0.4px] mb-6 '>
                HUNDREDS of
                <br />
                New lower prices!
              </h2>

              <p className='text-gray-600 text-base md:text-lg mb-8 leading-relaxed'>
                It s more affordable than ever to give every
                <br />
                room in your home a stylish makeover
              </p>

              <div className='flex items-center gap-3 text-gray-800 hover:text-blue-600 cursor-pointer transition-colors group'>
                <span className='font-medium text-lg'>Shop Now</span>
                <div className='transform group-hover:translate-x-1 transition-transform'>
                  <ArrowRight size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Artical;
