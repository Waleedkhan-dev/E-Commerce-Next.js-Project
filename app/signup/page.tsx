'use client';

import Image from 'next/image';
import { Fragment, useState } from 'react';
import bedimg from '../../public/images/crop.png';
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import { useRouter } from 'next/navigation';
import { IoEyeOutline } from 'react-icons/io5';

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, username, email, password }),
      });

      if (res.ok) {
        router.push('/');
      } else {
        const errorData = await res.json();
        alert(errorData.msg || 'Signup failed');
      }
    } catch (err) {
      console.error(err);
      alert('Something went wrong!');
    }
  };

  return (
    <Fragment>
      <div className='min-h-screen grid gap-0 grid-cols-1 md:grid-cols-2'>
        <div className='bg-[#F3F5F7] flex flex-col  gap-3'>
          <div className='pt-4 text-center'>
            <h1 className='text-xl font-bold'>3 legant</h1>
          </div>

          <div className='flex justify-end gap-2 mr-4 items-center md:gap-3 flex-1'>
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
          <div className='w-full max-w-md space-y-6'>
            <h1 className='text-3xl font-bold  text-start'>Signup</h1>
            <p className='font-inter font-normal text-base leading-[26px] tracking-[0px] text-[#6C7275]'>
              Already have an account?{' '}
              <span
                className='text-green-600 font-semibold cursor-pointer'
                onClick={() => router.push('/signin')}
              >
                Signin
              </span>
            </p>

            <form onSubmit={handleSubmit} className='space-y-6'>
              <div className='space-y-4'>
                <div>
                  <label className='font-inter font-normal text-base leading-[26px] tracking-[0px] text-[#6C7275]'>
                    Full Name
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type='text'
                    required
                    className='w-full border-b border-gray-400 focus:border-black outline-none py-1'
                  />
                </div>

                <div>
                  <label className='block font-inter font-normal text-base leading-[26px] tracking-[0px] text-[#6C7275]'>
                    Username
                  </label>
                  <input
                    type='text'
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className='w-full border-b border-gray-400 focus:border-black outline-none py-1'
                  />
                </div>

                <div>
                  <label className='block font-inter font-normal text-base leading-[26px] tracking-[0px] text-[#6C7275]'>
                    Email Address
                  </label>
                  <input
                    type='email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className='w-full border-b border-gray-400 focus:border-black outline-none py-1'
                  />
                </div>

                <div className='relative'>
                  <label className='block font-inter font-normal text-base leading-[26px] tracking-[0px] text-[#6C7275] '>
                    Password
                  </label>
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ? 'text' : 'password'}
                    required
                    className='w-full border-b border-gray-400 focus:border-black outline-none py-1 pr-10'
                  />

                  <div
                    className='absolute right-2 top-9 cursor-pointer text-gray-600'
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaRegEyeSlash /> : <IoEyeOutline />}
                  </div>
                </div>
              </div>

              <div className='flex items-start space-x-2'>
                <input type='checkbox' className='mt-1' required />
                <p className='text-sm text-[#6C7275]'>
                  I agree with{' '}
                  <span className='font-semibold text-black'>
                    Privacy Policy
                  </span>{' '}
                  and{' '}
                  <span className='font-semibold text-[#141718]'>
                    Terms of Use
                  </span>
                </p>
              </div>

              <button
                type='submit'
                className='w-full py-3 rounded-xl bg-black text-white font-semibold hover:bg-gray-800 transition'
              >
                Signup
              </button>
            </form>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default SignupPage;
