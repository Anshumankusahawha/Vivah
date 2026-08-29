import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    title: "Luxury Wedding Venues",
    subtitle: "Book your dream banquet hall & outdoor lawn",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    link: "/services?category=Banquet+Hall",
  },
  {
    title: "Royal Wedding Photography",
    subtitle: "Capture every precious moment forever",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    link: "/services?category=Photography",
  },
  {
    title: "Exquisite Catering & Flower Decor",
    subtitle: "Delight your guests with royal feasts & floral designs",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    link: "/services?category=Catering",
  },
];

const HeroSlider = () => {
  return (
    <div className="max-w-7xl mx-auto mt-6 px-5">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={true}
        pagination={{ clickable: true }}
        className="rounded-3xl overflow-hidden shadow-lg"
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="grid md:grid-cols-2 items-center bg-gradient-to-r from-pink-50 via-purple-50 to-rose-50 rounded-3xl overflow-hidden p-8 sm:p-12">
              {/* Left */}
              <div>
                <span className="bg-pink-100 text-pink-700 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 inline-block">
                  Vivah Featured
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight mb-3">
                  {item.title}
                </h2>
                <p className="text-base sm:text-xl text-gray-600 mb-6 font-medium">
                  {item.subtitle}
                </p>
                <Link
                  to={item.link}
                  className="bg-gradient-to-r from-pink-600 to-rose-500 text-white font-bold px-8 py-3.5 rounded-xl hover:from-pink-700 hover:to-rose-600 transition shadow-lg shadow-pink-200 inline-block"
                >
                  Explore Services
                </Link>
              </div>

              {/* Right */}
              <div className="flex justify-center mt-6 md:mt-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full max-w-md h-72 object-cover rounded-2xl shadow-md border-4 border-white"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;