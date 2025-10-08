import { ArrowRight } from 'lucide-react';
import { Fragment } from 'react';
import Image from 'next/image';

export default function Maincontent() {
  return (
    <Fragment>
      <div className='w-full  py-8 md:py-16'>
        <div className='w-[80%]  mx-auto '>
          <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-8 mb-8 md:mb-12'>
            <div className='font-bold text-3xl md:text-4xl lg:text-5xl text-black leading-tight'>
              <h1>
                Simply Unique<span className='text-gray-400'>/</span>
              </h1>
              <h1>Simply Better.</h1>
            </div>
            <div className='text-gray-600 text-sm md:text-base max-w-xs'>
              <p>
                <h1 className='font-bold text-black'>3legant</h1> is a gift &
                decorations store based in HCMC, Vietnam. Est since 2019.
              </p>
            </div>
          </div>

          <div className='flex flex-col md:flex-row gap-4 md:gap-6 md:h-[480px]'>
            <div className='flex-1 relative group'>
              <div className='bg-gray-100 rounded-lg overflow-hidden h-64 md:h-full relative'>
                <div className='absolute top-6 left-6 z-10'>
                  <h2 className='text-2xl md:text-3xl font-bold text-black mb-2'>
                    Living Room
                  </h2>
                  <div className='flex items-center gap-2 text-black hover:text-gray-700 transition-colors cursor-pointer'>
                    <span className='text-sm md:text-base font-medium border-b border-black'>
                      Shop Now
                    </span>
                    <ArrowRight className='w-4 h-4' />
                  </div>
                </div>
                <div className='absolute bottom-0 right-32 w-full mt-2 h-[70vh]'>
                  <Image
                    src='/images/na.png'
                    alt='Living Room Chair'
                    fill
                    className='object-contain object-bottom-right transform  transition-transform duration-500'
                  />
                </div>
              </div>
            </div>

            <div className='flex-1 flex flex-col gap-6'>
              <div className='flex-1 relative group'>
                <div className='bg-gray-100 rounded-lg overflow-hidden h-64 md:h-full relative'>
                  <div className='absolute bottom-4 left-6 z-10'>
                    <h2 className='text-xl md:text-2xl font-bold text-black mb-2'>
                      Bedroom
                    </h2>
                    <div className='flex items-center gap-2 text-black hover:text-gray-700 transition-colors cursor-pointer'>
                      <span className='text-sm font-medium border-b border-black'>
                        Shop Now
                      </span>
                      <ArrowRight className='w-4 h-4' />
                    </div>
                  </div>
                  <div className='absolute bottom-0 right-0 w-2/3 h-full'>
                    <Image
                      src='/images/wal.png'
                      alt='Bedroom Furniture'
                      fill
                      className='object-contain object-bottom-right transform transition-transform duration-500'
                    />
                  </div>
                </div>
              </div>

              <div className='flex-1 relative group'>
                <div className='bg-gray-100 rounded-lg overflow-hidden h-64 md:h-full relative'>
                  <div className='absolute bottom-4 left-6 z-10'>
                    <h2 className='text-xl md:text-2xl font-bold text-black mb-2'>
                      Kitchen
                    </h2>
                    <div className='flex items-center gap-2 text-black hover:text-gray-700 transition-colors cursor-pointer'>
                      <span className='text-sm font-medium border-b border-black'>
                        Shop Now
                      </span>
                      <ArrowRight className='w-4 h-4' />
                    </div>
                  </div>
                  <div className='absolute bottom-0 right-0 w-2/3 h-full'>
                    <Image
                      src='/images/ovn.png'
                      alt='Kitchen Appliance'
                      fill
                      className='object-contain object-bottom-right transform 
                      transition-transform duration-500'
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
}
