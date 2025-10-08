'use client';

import Maincontent from '@/components/Maincontent';
import { Navbar } from '@/components/Navbar';
import ImageSlider from '@/components/Slider';
import ProductGrid from './product/page';

import Artical from '@/components/Artical';
import ProductsArt from '@/components/ProductsArt';
import Joinsection from './JoinSection/page';
import Footer from '@/components/Footer';
import Cards from './Cards/page';
import ProductDetailPage from './product/[id]/page';

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <ImageSlider />
      <Maincontent />
      <ProductGrid />
      <Cards />
      <Artical />
      <ProductsArt />
      <Joinsection />
      <Footer />
      {/* <ProductDetailPage /> */}
    </div>
  );
}
