'use client';

import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import Link from 'next/link';
import { CiHeart } from 'react-icons/ci';
import { IoIosArrowRoundForward } from 'react-icons/io';
// import Image from 'next/image';
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
    productId: number;
  };
}

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [cartItems, setCartItems] = useState(new Set());

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('https://fakestoreapi.com/products?limit=4');
      const data = await res.json();
      console.log('data', data);

      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products:', error);
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className='w-4 h-4 fill-current text-black' />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Star
            key={i}
            className='w-4 h-4 fill-current text-black opacity-50'
          />
        );
      } else {
        stars.push(<Star key={i} className='w-4 h-4 text-gray-300' />);
      }
    }
    return stars;
  };

  const handleAddToCart = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();

    setCartItems((prev) => new Set([...prev, productId]));

    setTimeout(() => {
      setCartItems((prev) => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }, 2000);
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <div className='text-gray-600 text-lg'> products is loading .....</div>
      </div>
    );
  }

  return (
    <div className='min-h-screen w-full bg-white  '>
      <div className='w-[80%]  mx-auto'>
        <div className='flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4'>
          <div>
            <h1 className='text-2xl sm:text-3xl font-bold text-gray-900 mb-2'>
              New <br /> Arrival
            </h1>
          </div>
          <div className='text-sm flex items-start gap-2  text-gray-600 underline'>
            <h1>More Products </h1>
            <h1>
              <IoIosArrowRoundForward />
            </h1>
          </div>
        </div>

        <div>
          <div className='hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6'>
            {products.map((product) => (
              <div
                key={product.id}
                className='bg-white rounded-lg p-3 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group relative'
              >
                <Link href={`/product/${product.id}`} className='block'>
                  <div className='relative'>
                    <div className='bg-[#F3F5F7]'>
                      <div className='absolute gap-2 flex flex-col'>
                        <span className='top-5 left-2 bg-white text-black text-xs font-medium px-2 py-1 rounded z-10'>
                          NEW
                        </span>
                        <span className='left-2 bg-green-500 text-white text-xs font-medium p-2 rounded z-10'>
                          -50%
                        </span>
                      </div>
                      <span className='absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-3 rounded-full bg-white text-black text-xs font-medium px-2 py-1 rounded z-10'>
                        <CiHeart />
                      </span>

                      <div className='aspect-square bg-gray-50 rounded-lg mb-4 flex items-center justify-center overflow-hidden'>
                        <img
                          src={product.image}
                          alt={product.title}
                          className='w-full h-full object-contain p-4 transition-transform duration-300'
                        />
                      </div>

                      <div className='px-4 pb-4'>
                        <button
                          onClick={(e) => handleAddToCart(e, product.id)}
                          className='w-full py-2.5 bg-black text-white opacity-0 group-hover:opacity-100 px-4 rounded-lg font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2'
                        >
                          {cartItems.has(product.id) ? 'Added!' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                    <div className='flex mb-2'>
                      {renderStars(product.rating.rate)}
                      <span className='ml-2 text-sm text-gray-500'>
                        ({product.rating.count})
                      </span>
                    </div>

                    <h3 className='font-semibold text-gray-900 mb-2 text-sm line-clamp-2 min-h-[2.5rem] group-hover:text-blue-600 transition-colors'>
                      {product.title}
                    </h3>

                    <div className='flex items-center justify-between mb-3'>
                      <div className='flex items-center gap-2'>
                        <span className='font-bold text-lg text-gray-900'>
                          {formatPrice(product.price)}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className='sm:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4'>
            {products.map((product) => (
              <div
                key={product.id}
                className='min-w-[250px] bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group relative snap-start'
              >
                <Link href={`/product/${product.id}`} className='block'>
                  <div className='relative'>
                    <div className='aspect-square bg-gray-50 rounded-lg mb-4 flex items-center justify-center overflow-hidden'>
                      <image
                        src={product.image}
                        alt={product.title}
                        className='w-full h-full object-contain p-4'
                      />
                    </div>

                    <h3 className='font-semibold text-gray-900 mb-2 text-sm line-clamp-2 min-h-[2.5rem]'>
                      {product.title}
                    </h3>

                    <div className='flex items-center justify-between mb-3'>
                      <span className='font-bold text-lg text-gray-900'>
                        {formatPrice(product.price)}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {products.length === 0 && !loading && (
          <div className='text-center py-12'>
            <p className='text-gray-500 text-lg'>No products found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
