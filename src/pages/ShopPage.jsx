import Navbar from '../components/Navbar';
import products from '../data/products.json';

export default function ShopPage() {
  return (
    <>
      <Navbar />
      <section id="shop">
        <div className="content">
          <h1>Shop Our Products</h1>
          <div className="product-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} />
                <h2>{product.name}</h2>
                <p>${product.price}</p>
                <button className="btn">Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}