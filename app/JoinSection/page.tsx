import { Fragment } from 'react';
import Image from 'next/image';
import { MdOutlineEmail } from 'react-icons/md';

export default function Joinsection() {
  return (
    <Fragment>
      <div className='flex justify-between items-center gap-6 bg-[#F9FAFB]  rounded-2xl shadow-md'>
        <div className='relative hidden md:block'>
          <Image
            src='/images/desk.png'
            alt='Kitchen Appliance'
            width={300}
            height={300}
            className='object-contain object-bottom-right transition-transform duration-500 '
          />
        </div>

        <div className='flex flex-col md:justify-center items-center text-center gap-4'>
          <h1 className='text-3xl font-bold text-gray-900'>
            Join Our Newsletter
          </h1>
          <p className='text-gray-600'>
            Sign up for deals, new products and promotions
          </p>

          <div className='flex w-full max-w-md items-center border-b border-gray-400 focus-within:border-black'>
            <MdOutlineEmail size={22} className='text-gray-500 mr-2' />
            <input
              type='email'
              placeholder='Enter your email'
              className='flex-1 bg-transparent outline-none py-3 text-gray-800 placeholder-gray-400'
            />
            <button className='ml-3 px-5 py-2  text-black rounded-lg font-medium  transition'>
              Sign Up
            </button>
          </div>
        </div>

        <div className='relative hidden  md:block'>
          <Image
            src='/images/join1.png'
            alt='Newsletter Illustration'
            width={500}
            height={500}
            className='object-contain object-bottom-left transition-transform duration-500 '
          />
        </div>
      </div>
    </Fragment>
  );
}
