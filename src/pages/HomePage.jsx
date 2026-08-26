import NavBar from "../components/Navbar";
import Footer from "../components/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <section id="home">
        <div className="content">
          <h1>Welcome to Gamerando</h1>
          <p>Your one-stop shop for all things gaming!</p>
          <a href="/shop" className="btn">Shop Now</a>
        </div>
      </section>

      <section id="features">
        <div className="content">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>Wide range of products</li>
            <li>Competitive prices</li>
            <li>Fast shipping</li>
            <li>Excellent customer service</li>
          </ul>
        </div>
      </section>

      <section id="socials">
        <div className="content">
          <h2>Follow Us</h2>
          <div className="social-links">
            <a href="https://facebook.com/gamerando" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://twitter.com/gamerando" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://instagram.com/gamerando" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}