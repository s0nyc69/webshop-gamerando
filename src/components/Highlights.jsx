import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "../App.css";

import products from "../data/products.json";

export default function Highlights() {
  const highlights = products.sort(() => 0.5 - Math.random()).slice(0, 6);

  return (
    <div className="relative max-w-[80vw] mx-auto">
        <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={3}
        spaceBetween={50}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        >
        {highlights.map((highlight) => (
            <SwiperSlide key={highlight.id}>
            <img src={highlight.image} alt={highlight.id} />
            <Link to={"/products/" + highlight.id}>
                <h2>{highlight.name}</h2>
                <p>{highlight.price}</p>
            </Link>
            </SwiperSlide>
        ))}
        </Swiper>

    </div>
  );
}
