import { Fragment } from 'react';
import { FaInstagram, FaYoutube, FaFacebookF } from 'react-icons/fa';
import Link from 'next/link';

const Footer = () => {
  return (
    <Fragment>
      <footer className='bg-[#141718] text-white w-full mt-10'>
        <div className='w-[90%] mx-auto py-10 flex flex-col md:flex-row justify-between gap-8'>
          <div className='flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4'>
            <h1 className='text-2xl font-bold'>3lagent</h1>
            <span className='hidden md:block h-6 w-[1px] bg-gray-500'></span>{' '}
            <p className='text-gray-400'>Gift & Decoration Store</p>
          </div>

          <div className='flex flex-col md:flex-row gap-4 md:gap-8 items-center'>
            <Link href='/' className='hover:text-green-600 transition'>
              Home
            </Link>
            <Link href='/shop' className='hover:text-green-600 transition'>
              Shop
            </Link>
            <Link href='/products' className='hover:text-green-600 transition'>
              Products
            </Link>
            <Link href='/contact' className='hover:text-green-600 transition'>
              Contact Us
            </Link>
          </div>
        </div>

        <hr className='border-gray-700 mx-auto md:block hidden w-[90%]' />

        <div className='w-[80%] mx-auto py-4 flex flex-col-reverse md:flex-row justify-between items-center text-gray-500 text-sm gap-2'>
          <div className='md:flex flex-col-reverse  items-center gap-10'>
            <p>© 2023 3lagent. All rights reserved.</p>
            <div className='flex gap-4'>
              <Link href='/privacy' className='hover:text-green-600 transition'>
                Privacy Policy
              </Link>
              <Link href='/terms' className='hover:text-green-600 transition'>
                Terms of Use
              </Link>
            </div>
          </div>
          <div className='flex gap-4 items-center justify-center md:justify-start text-xl text-gray-400'>
            <a
              href='https://instagram.com'
              target='_blank'
              rel='waleed'
              className='hover:text-pink-500 transition'
            >
              <FaInstagram />
            </a>
            <a
              href='https://youtube.com'
              target='_blank'
              rel='waleed'
              className='hover:text-red-600 transition'
            >
              <FaYoutube />
            </a>
            <a
              href='https://facebook.com'
              target='_blank'
              rel='noopener noreferrer'
              className='hover:text-blue-600 transition'
            >
              <FaFacebookF />
            </a>
          </div>
        </div>
      </footer>
    </Fragment>
  );
};

export default Footer;
