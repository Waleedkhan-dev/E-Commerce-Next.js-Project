'use clint';

import Image from 'next/image';
import { IoIosArrowRoundForward } from 'react-icons/io';

const articles = [
  {
    id: 1,
    title: '7 ways to decor your home',
    image: '/images/art1.jpg',
  },
  {
    id: 2,
    title: 'Kitchen organization',
    image: '/images/art2.jpg',
  },
  {
    id: 3,
    title: 'Decor your bedroom',
    image: '/images/art3.jpg',
  },
];

const ProductsArt = () => {
  return (
    <section className='px-6 w-full py-10'>
      <div className='w-[80%] mx-auto'>
        <div className='flex items-center justify-between mb-6'>
          <h2 className='text-2xl font-bold'>Articles</h2>
          <button className='text-sm font-medium text-gray-600 hover:text-black flex items-center gap-1'>
            More Articles <IoIosArrowRoundForward size={20} />
          </button>
        </div>

        <div className='grid grid-cols-1  md:grid-cols-3 gap-6'>
          {articles.map((article) => (
            <div key={article.id} className='group'>
              <div className='relative w-full h-64 overflow-hidden '>
                <Image
                  src={article.image}
                  alt=''
                  width={500}
                  height={500}
                  className='object-fit transition-transform duration-300'
                />
              </div>

              <h3 className='mt-3 text-lg font-semibold'>{article.title}</h3>

              <button className='mt-2 text-sm font-medium text-gray-700 hover:text-black flex items-center gap-1'>
                Read More <IoIosArrowRoundForward size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsArt;
