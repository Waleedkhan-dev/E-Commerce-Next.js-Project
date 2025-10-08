import Link from 'next/link';
import { Fragment, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/logout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (res.ok) {
        router.push('/signin');
        router.refresh();
      } else {
        console.error('Logout failed');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <Fragment>
      <nav className='hidden md:flex justify-between items-center px-4 py-3 bg-white border-b border-gray-200'>
        <div className='flex items-center justify-between mx-auto w-[80%]'>
          <div className='flex items-end w-[20%]'>
            <Link href='/'>
              <h1 className='font-poppins font-medium text-[24px] leading-[24px] tracking-[0px] text-center text-black cursor-pointer'>
                3lagent
              </h1>
            </Link>
          </div>

          <div className='flex items-center justify-center w-[40%]'>
            <ul className='flex space-x-8'>
              <li>
                <Link
                  href='/'
                  className='text-gray-700 hover:text-black transition-colors'
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href='/shop'
                  className='text-gray-700 hover:text-black transition-colors'
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href='/product'
                  className='text-gray-700 hover:text-black transition-colors'
                >
                  Product
                </Link>
              </li>
              <li>
                <Link
                  href='/contact'
                  className='text-gray-700 hover:text-black transition-colors'
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div className='flex items-center justify-end space-x-4 w-[20%]'>
            <div className='flex items-center'>
              <button className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
                <Search size={20} className='text-gray-700' />
              </button>
              <button className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
                <User size={20} className='text-gray-700' />
              </button>
              <button className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
                <ShoppingBag size={20} className='text-gray-700' />
              </button>
              <button className='flex items-center justify-center w-6 h-6 bg-black text-white rounded-full'>
                2
              </button>
              <button
                onClick={handleLogout}
                className='ml-4 px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors'
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <nav className='md:hidden flex justify-between items-center px-4 py-3 bg-white border-b border-gray-200'>
        <div className='flex  items-center'>
          <button
            onClick={toggleMobileMenu}
            className='p-2 hover:bg-gray-100 rounded-full transition-colors'
          >
            <Menu size={20} className='text-gray-700' />
          </button>

          <div className='flex items-center '>
            <Link href='/'>
              <h1 className='font-bold text-xl text-black cursor-pointer'>
                3lagent
              </h1>
            </Link>
          </div>
        </div>

        <div className='flex items-center space-x-2'>
          <button className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
            <Search size={18} className='text-gray-700' />
          </button>
          <button className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
            <ShoppingBag size={18} className='text-gray-700' />
          </button>
          <button
            onClick={handleLogout}
            className='p-2 hover:bg-gray-100 rounded-full transition-colors text-sm text-red-600'
          >
            Logout
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div
          className='absolute inset-0 bg-black bg-opacity-50'
          onClick={toggleMobileMenu}
        />

        <div
          className={`absolute left-0 top-0 h-full w-80 bg-white shadow-lg transform transition-transform duration-300 ${
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className='flex items-center justify-between p-4 border-b border-gray-200'>
            <Link href='/'>
              <h2 className='font-bold text-lg text-black cursor-pointer'>
                3lagent
              </h2>
            </Link>
            <button
              onClick={toggleMobileMenu}
              className='p-2 hover:bg-gray-100 rounded-full transition-colors'
            >
              <X size={20} className='text-gray-700' />
            </button>
          </div>

          <div className='p-4 border-b border-gray-200'>
            <div className='relative'>
              <Search
                size={16}
                className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400'
              />
              <input
                type='text'
                placeholder='Search...'
                className='w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-black'
              />
            </div>
          </div>

          <div className='p-4'>
            <div className='space-y-1 mb-6'>
              <h3 className='text-sm font-medium text-gray-500 uppercase tracking-wide mb-2'>
                Menu
              </h3>
              <Link
                href='/'
                className='block py-2 text-gray-700 hover:text-black transition-colors'
                onClick={toggleMobileMenu}
              >
                Home
              </Link>
              <Link
                href='/shop'
                className='block py-2 text-gray-700 hover:text-black transition-colors'
                onClick={toggleMobileMenu}
              >
                Shop
              </Link>
              <Link
                href='/product'
                className='block py-2 text-gray-700 hover:text-black transition-colors'
                onClick={toggleMobileMenu}
              >
                Product
              </Link>
              <Link
                href='/contact'
                className='block py-2 text-gray-700 hover:text-black transition-colors'
                onClick={toggleMobileMenu}
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className='absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200'>
            <div className='flex items-center space-x-3 mb-4'>
              <div className='w-8 h-8 bg-black rounded-full flex items-center justify-center'>
                <User size={16} className='text-white' />
              </div>
              <span className='text-sm text-gray-700'>Welcome User!</span>
            </div>
            <button
              onClick={handleLogout}
              className='w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors'
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </Fragment>
  );
};
