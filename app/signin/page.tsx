'use client';

import Image from 'next/image';
import React, { Fragment, useState } from 'react';
import bedimg from '../../public/images/crop.png';
import { FaRegEyeSlash } from 'react-icons/fa';
import axios from 'axios';
import Link from 'next/link';
import { IoEyeOutline } from 'react-icons/io5';

const SigninPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/signin', formData);
      console.log('Login success:', response.data);

      const { token } = response.data;
      document.cookie = `token=${token}; path=/;`;

      setFormData({ name: '', password: '' });
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Fragment>
      <div className='min-h-screen gap-0 grid grid-cols-1 md:grid-cols-2 gap-x-8'>
        <div className='bg-[#F3F5F7] flex flex-col gap-3'>
          <div className='pt-4 text-center'>
            <h1 className='text-xl font-bold'>3 legant</h1>
          </div>

          <div className='flex  justify-end gap-2 mr-4 items-center md:gap-3.5 flex-1'>
            <Image
              src={bedimg}
              alt='Signup Illustration'
              width={800}
              height={600}
              className='object-contain'
            />
          </div>
        </div>

        <div className='flex items-center justify-center p-6'>
          <div className='w-full max-w-md space-y-8'>
            <div className='text-start'>
              <h1 className='text-4xl font-bold text-gray-900'>Sign In</h1>
              <p className='mt-2 font-inter font-normal text-base leading-[26px] tracking-[0px] text-[#6C7275]'>
                Don&apos;t have an account?{' '}
                <Link
                  href='/signup'
                  className='text-green-600 font-semibold cursor-pointer hover:underline'
                >
                  Sign Up
                </Link>
              </p>
            </div>

            <form onSubmit={handleSubmit} className='space-y-6'>
              <div>
                <label className='block text-sm font-medium text-gray-700'>
                  Username or Email Address
                </label>
                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  className='w-full border-b border-gray-300 focus:border-black transition-colors outline-none py-2'
                  placeholder=''
                />
              </div>

              <div className='relative'>
                <label className='block text-sm font-medium text-gray-700'>
                  Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name='password'
                  value={formData.password}
                  onChange={handleChange}
                  className='w-full border-b border-gray-300 focus:border-black transition-colors outline-none py-2 pr-10'
                  placeholder=''
                />

                <div
                  className='absolute right-2 top-9 cursor-pointer text-gray-500 hover:text-black'
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
                </div>
              </div>

              <div className='flex items-center justify-between text-sm'>
                <label className='flex items-center space-x-2'>
                  <input
                    type='checkbox'
                    className='accent-black h-4 w-4 rounded'
                  />
                  <span className='text-gray-600'>Remember me</span>
                </label>

                <button
                  type='button'
                  className='text-[#141718] font-medium hover:underline'
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type='submit'
                className='w-full py-3 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition'
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default SigninPage;
