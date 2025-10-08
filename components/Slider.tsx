'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { PiDotOutlineLight } from 'react-icons/pi';

export default function ImageSlider() {
  const images = [
    '/images/swiper.jpg',
    '/images/swiper.jpg',
    '/images/swiper.jpg',
  ];

  return (
    <div className='w-full'>
      <div className='w-[80%] mx-auto relative'>
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          pagination={{
            el: '.custom-pagination',
            clickable: true,
            renderBullet: (index, className) => {
              return `<span class="${className} text-2xl text-gray-400 mx-1 cursor-pointer">${PiDotOutlineLight(
                {}
              )}</span>`;
            },
          }}
        >
          {images.map((src, index) => (
            <SwiperSlide key={index}>
              <div className='relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[700px]'>
                <Image
                  src={src}
                  alt={`Image ${index}`}
                  fill
                  className='object-cover '
                  priority
                />
              </div>
            </SwiperSlide>
          ))}

          <button className='swiper-button-prev hidden md:flex absolute top-1/2 left-4 z-10 -translate-y-1/2 bg-white/60 text-white p-3 rounded-full hover:bg-white'>
            <FaArrowLeft size={20} />
          </button>
          <button className='swiper-button-next hidden md:flex absolute top-1/2 right-4 z-10 -translate-y-1/2 bg-white/60 text-white p-3 rounded-full hover:bg-white'>
            <FaArrowRight size={20} />
          </button>

          <div className='custom-pagination absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2'></div>
        </Swiper>
      </div>
    </div>
  );
}
