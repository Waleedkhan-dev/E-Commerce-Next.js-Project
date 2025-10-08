'use client';

import { useState, useEffect } from 'react';
import { Star, ArrowLeft, Plus, Minus, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function ProductDetailPage({ params }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (params?.id) {
      fetchProduct(params.id);
    }
  }, [params?.id]);

  const fetchProduct = async (id) => {
    try {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      if (!res.ok) {
        throw new Error('Product not found');
      }
      const data = await res.json();
      console.log('Product data:', data);
      setProduct(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching product:', error);
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return `$${price.toFixed(2)}`;
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className='w-5 h-5 fill-current text-yellow-400' />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <Star
            key={i}
            className='w-5 h-5 fill-current text-yellow-400 opacity-50'
          />
        );
      } else {
        stars.push(<Star key={i} className='w-5 h-5 text-gray-300' />);
      }
    }
    return stars;
  };

  const handleQuantityChange = (type) => {
    if (type === 'increment') {
      setQuantity((prev) => prev + 1);
    } else if (type === 'decrement' && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <div className='text-gray-600 text-lg'>Loading product details...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className='min-h-screen bg-gray-50 flex flex-col items-center justify-center'>
        <div className='text-gray-600 text-lg mb-4'>Product not found</div>
        <Link
          href='/products'
          className='bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors'
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='bg-white shadow-sm'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 py-4'>
          <nav className='flex items-center gap-2 text-sm text-gray-600'>
            <Link href='/' className='hover:text-gray-800'>
              Home
            </Link>
            <span>/</span>
            <Link href='/products' className='hover:text-gray-800'>
              Products
            </Link>
            <span>/</span>
            <span className='text-gray-900 capitalize'>{product.category}</span>
          </nav>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 py-8'>
        <button
          onClick={() => router.back()}
          className='flex items-center gap-2 text-gray-800 mb-8 hover:text-gray-600 transition-colors group'
        >
          <ArrowLeft className='w-5 h-5 group-hover:-translate-x-1 transition-transform' />
          Back to Products
        </button>

        <div className='bg-white rounded-xl shadow-sm overflow-hidden'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 p-4 sm:p-8'>
            <div className='space-y-4'>
              <div className='aspect-square bg-gray-50 rounded-lg flex items-center justify-center overflow-hidden'>
                <img
                  src={product.image}
                  alt={product.title}
                  className='w-full h-full object-contain p-8'
                />
              </div>
            </div>

            <div className='space-y-6'>
              <div className='flex items-center gap-3'>
                <span className='inline-block bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded-full'>
                  NEW
                </span>
                <span className='text-sm text-gray-500 capitalize'>
                  {product.category}
                </span>
              </div>

              <h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight'>
                {product.title}
              </h1>

              <div className='flex items-center gap-3'>
                <div className='flex items-center gap-1'>
                  {renderStars(product.rating.rate)}
                </div>
                <span className='text-sm text-gray-600'>
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </div>

              <div className='flex items-center gap-4'>
                <span className='text-3xl sm:text-4xl font-bold text-gray-900'>
                  {formatPrice(product.price)}
                </span>
                <span className='text-lg sm:text-xl text-gray-500 line-through'>
                  {formatPrice(product.price * 1.3)}
                </span>
                <span className='bg-red-100 text-red-800 text-sm font-medium px-2 py-1 rounded'>
                  23% OFF
                </span>
              </div>

              <div className='border-t border-gray-200 pt-6 space-y-4'>
                <div className='flex items-center gap-4 mb-4'>
                  <span className='text-lg font-semibold text-gray-900'>
                    Quantity:
                  </span>
                  <div className='flex items-center border border-gray-300 rounded-lg'>
                    <button
                      onClick={() => handleQuantityChange('decrement')}
                      className='p-2 hover:bg-gray-50 transition-colors'
                      disabled={quantity <= 1}
                    >
                      <Minus className='w-4 h-4' />
                    </button>
                    <span className='px-4 py-2 font-semibold text-gray-900 border-x border-gray-300 min-w-[60px] text-center'>
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange('increment')}
                      className='p-2 hover:bg-gray-50 transition-colors'
                    >
                      <Plus className='w-4 h-4' />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                    addedToCart
                      ? 'bg-green-600 text-white'
                      : 'bg-black text-white hover:bg-gray-800 transform hover:scale-[1.02]'
                  }`}
                >
                  {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
                </button>
              </div>

              <div className='border-t border-gray-200 pt-6'>
                <h3 className='text-lg font-semibold mb-3 text-gray-900'>
                  Description
                </h3>
                <p className='text-gray-700 leading-relaxed'>
                  {product.description}
                </p>
              </div>

              <div className='border-t border-gray-200 pt-6'>
                <div className='grid grid-cols-2 gap-4 text-sm'>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                    <span className='text-gray-600'>Free Shipping</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-blue-500 rounded-full'></div>
                    <span className='text-gray-600'>30-Day Returns</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-purple-500 rounded-full'></div>
                    <span className='text-gray-600'>Secure Payment</span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 bg-orange-500 rounded-full'></div>
                    <span className='text-gray-600'>24/7 Support</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className='lg:hidden mt-6 bg-white rounded-xl shadow-sm p-4 sticky bottom-0 border-t border-gray-200'>
          <div className='flex items-center justify-between mb-4'>
            <div>
              <div className='text-2xl font-bold text-gray-900'>
                {formatPrice(product.price * quantity)}
              </div>
              <div className='text-sm text-gray-500'>
                {quantity} item{quantity > 1 ? 's' : ''}
              </div>
            </div>
            <div className='flex items-center border border-gray-300 rounded-lg'>
              <button
                onClick={() => handleQuantityChange('decrement')}
                className='p-2 hover:bg-gray-50 transition-colors'
                disabled={quantity <= 1}
              >
                <Minus className='w-4 h-4' />
              </button>
              <span className='px-3 py-2 font-semibold text-gray-900 border-x border-gray-300 min-w-[50px] text-center'>
                {quantity}
              </span>
              <button
                onClick={() => handleQuantityChange('increment')}
                className='p-2 hover:bg-gray-50 transition-colors'
              >
                <Plus className='w-4 h-4' />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              addedToCart
                ? 'bg-green-600 text-white'
                : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            <ShoppingCart className='w-5 h-5' />
            {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
