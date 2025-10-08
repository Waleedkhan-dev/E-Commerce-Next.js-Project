// import { useState, useEffect } from 'react';
// import { Star, ArrowLeft } from 'lucide-react';

// interface Rating {
//   rate: number;
//   count: number;
// }

// interface Product {
//   id: number;
//   title: string;
//   price: number;
//   description: string;
//   category: string;
//   image: string;
//   rating: Rating;
// }

// const ProductGrid = () => {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const fetchProducts = async (): Promise<void> => {
//     try {
//       const res = await fetch('https://fakestoreapi.com/products');
//       const data: Product[] = await res.json();
//       console.log('data', data);

//       setProducts(data.slice(0, 5));
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching products:', error);
//       setLoading(false);
//     }
//   };

//   const handleProductClick = (product: Product): void => {
//     setSelectedProduct(product);
//   };

//   const handleBackClick = (): void => {
//     setSelectedProduct(null);
//   };

//   const formatPrice = (price: number): string => {
//     return `$${price.toFixed(2)}`;
//   };

//   const renderStars = (rating: number) => {
//     const stars = [];
//     const fullStars = Math.floor(rating);
//     const hasHalfStar = rating % 1 !== 0;

//     for (let i = 0; i < 5; i++) {
//       if (i < fullStars) {
//         stars.push(
//           <Star key={i} className='w-3 h-3 fill-current text-yellow-400' />
//         );
//       } else if (i === fullStars && hasHalfStar) {
//         stars.push(
//           <Star
//             key={i}
//             className='w-3 h-3 fill-current text-yellow-400 opacity-50'
//           />
//         );
//       } else {
//         stars.push(<Star key={i} className='w-3 h-3 text-gray-300' />);
//       }
//     }
//     return stars;
//   };

//   if (loading) {
//     return (
//       <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
//         <div className='text-gray-600'>Loading products...</div>
//       </div>
//     );
//   }

//   if (selectedProduct) {
//     return (
//       <div className='min-h-screen bg-gray-50 p-6'>
//         <div className='max-w-6xl mx-auto'>
//           <button
//             onClick={handleBackClick}
//             className='flex items-center gap-2 text-gray-800 mb-6 hover:text-gray-600 transition-colors'
//           >
//             <ArrowLeft className='w-5 h-5' />
//             Back to Products
//           </button>

//           <div className='bg-white rounded-lg shadow-sm p-8'>
//             <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
//               <div className='flex justify-center'>
//                 <img
//                   src={selectedProduct.image}
//                   alt={selectedProduct.title}
//                   className='w-full max-w-md h-96 object-contain'
//                 />
//               </div>

//               <div className='space-y-6'>
//                 <div>
//                   <span className='inline-block bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded mb-3'>
//                     NEW
//                   </span>
//                   <h1 className='text-3xl font-bold text-gray-900 mb-2'>
//                     {selectedProduct.title}
//                   </h1>
//                   <p className='text-gray-600 mb-4 capitalize'>
//                     Category: {selectedProduct.category}
//                   </p>
//                 </div>

//                 <div className='flex items-center gap-2'>
//                   <div className='flex'>
//                     {renderStars(selectedProduct.rating.rate)}
//                   </div>
//                   <span className='text-sm text-gray-500'>
//                     ({selectedProduct.rating.count} reviews)
//                   </span>
//                 </div>

//                 <div className='text-3xl font-bold text-gray-900'>
//                   {formatPrice(selectedProduct.price)}
//                 </div>

//                 <div>
//                   <h3 className='text-lg font-semibold mb-2'>Description</h3>
//                   <p className='text-gray-700 leading-relaxed'>
//                     {selectedProduct.description}
//                   </p>
//                 </div>

//                 <button className='w-full bg-black text-white py-3 px-6 rounded   transition-colors font-medium'>
//                   Add to Cart
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className='  p-6'>
//       <div className='w-[80%] mx-auto'>
//         <div className='flex items-center justify-between '>
//           <div>
//             <h1 className='text-2xl font-bold text-gray-900 mb-1'>
//               New Arrivals
//             </h1>
//           </div>
//           <button className='text-sm text-gray-600 hover:text-gray-800 underline'>
//             More Products →
//           </button>
//         </div>

//         <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6'>
//           {products.map((product) => (
//             <div
//               key={product.id}
//               onClick={() => handleProductClick(product)}
//               className='bg-[#F3F5F7] rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group'
//             >
//               <div className='relative p-4'>
//                 <span className='absolute top-2 left-2 bg-green-500 text-white text-xs font-medium px-2 py-1 rounded z-10'>
//                   NEW
//                 </span>

//                 <div className='aspect-square bg-gray-50 rounded-lg mb-4 flex items-center justify-center overflow-hidden'>
//                   <img
//                     src={product.image}
//                     alt={product.title}
//                     className='w-full h-full object-contain p-2'
//                   />
//                 </div>

//                 <button className='w-full bg-black text-white py-2 px-4 rounded text-sm font-medium  transition-opacity mb-3'>
//                   Add to Cart
//                 </button>

//                 <div className='flex mb-2'>
//                   {renderStars(product.rating.rate)}
//                 </div>

//                 <h3 className='font-medium text-gray-900 mb-1 text-sm line-clamp-2 min-h-[2.5rem]'>
//                   {product.title}
//                 </h3>

//                 <div className='flex items-center gap-2'>
//                   <span className='font-bold text-gray-900'>
//                     {formatPrice(product.price)}
//                   </span>
//                   <span className='text-sm text-gray-500 line-through'>
//                     {formatPrice(product.price * 1.5)}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductGrid;
