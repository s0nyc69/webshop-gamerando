import { Link } from "react-router-dom";
import { useContext } from "react";
import UserContext from "../contexts/UserContext.jsx";
import Highlights from "../components/Highlights";


export default function HomePage() {
  const { user } = useContext(UserContext);

  return (
      <div className="flex flex-col min-h-screen">
        <div className="flex flex-col gap-8 flex-1">
          <section className="mt-8" id="home">
            <div className="flex flex-col justify-center min-h-[50vh] items-center gap-4 text-center p-8">
              <h1 className="text-4xl font-bold mb-4">
                { user ? `Welcome back, ${user}!` : "Welcome to Sneakerando" }

              </h1>
              <p className="text-lg mb-6">
                Your one-stop shop for all sneaker collections!
              </p>
              <Link
                to="/shop"
                className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors duration-300"
              >
                Shop Now
              </Link>
            </div>
          </section>

          <section id="highlights">
            <Highlights />
          </section>

          <section id="features">
            <div className="bg-orange-400 p-8 text-center min-h-[50vh] flex flex-col justify-center items-center text-white">
              <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-left">
                <li className="bg-blue-500 text-white border border-orange-500 rounded-xl p-4 min-h-[100px] flex items-center justify-center">
                  Wide range of products
                </li>
                <li className="bg-blue-500 text-white border border-orange-500 rounded-xl p-4 min-h-[100px] flex items-center justify-center">
                  Competitive prices
                </li>
                <li className="bg-blue-500 text-white border border-orange-500 rounded-xl p-4 min-h-[100px] flex items-center justify-center">
                  Fast shipping
                </li>
                <li className="bg-blue-500 text-white border border-orange-500 rounded-xl p-4 min-h-[100px] flex items-center justify-center">
                  Excellent customer service
                </li>
              </ul>
            </div>
          </section>

          <section id="socials">
            <div className="bg-blue-400 text-center p-8 text-white">
              <h2 className="text-2xl font-bold mb-4">Follow Us</h2>
              <div className="flex justify-center space-x-4">
                <a
                  className="hover:underline"
                  href="https://facebook.com/sneakerando"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
                <a
                  className="hover:underline"
                  href="https://twitter.com/sneakerando"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Twitter
                </a>
                <a
                  className="hover:underline"
                  href="https://instagram.com/sneakerando"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
  );
}
