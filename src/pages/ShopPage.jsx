import products from '../data/products.json';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <section id="shop">
        <div className="p-8 flex-1">
          <h1 className="text-3xl font-bold mb-8">Shop Our Products</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}