"use client";

import { Link } from "@/lib/router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const slides = [
  { heading: "Fresh Products Delivered to your Door", sub: "Get 20% off your first order", category: "SuperMarket" },
  { heading: "Premium Quality Guaranteed", sub: "Fresh from the source to your table", category: "Electronics" },
  { heading: "Fast & Free Delivery", sub: "Same day delivery available on all orders", category: "Women's Fashion" },
];

const HeroSlider = ({ categories }: any) => {
  const background = (name, index) => categories.find((c) => c.name === name)?.image ?? categories[index]?.image;

  return (
    <section className="relative">
      <Swiper modules={[Autoplay, Navigation, Pagination]} navigation pagination={{ clickable: true }} autoplay={{ delay: 5000 }} loop className="hero-slider">
        {slides.map((slide, index) => {
          const photo = background(slide.category, index);
          return (
            <SwiperSlide key={slide.heading}>
              <div className="relative h-[340px] md:h-[420px] overflow-hidden bg-green-600">
                {photo && <img src={photo} alt="" className="absolute inset-0 w-full h-full object-cover" />}
                <div className="absolute inset-0 bg-gradient-to-r from-green-600/95 via-green-500/80 to-green-400/50"></div>
                <div className="relative shell h-full flex flex-col justify-center text-white md:pl-[80px] min-[1440px]:pl-4">
                  <h1 className="text-3xl md:text-5xl font-bold max-w-[560px]">{slide.heading}</h1>
                  <p className="mt-4 text-lg text-white/90">{slide.sub}</p>
                  <div className="flex gap-3 mt-7">
                    <Link to="/products" className="bg-white text-brand font-semibold px-6 py-3 rounded-lg hover:scale-105 transition">Shop Now</Link>
                    <Link to="/products?sort=-priceAfterDiscount" className="border-2 border-white/80 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-brand transition">View Deals</Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
};

export default HeroSlider;
