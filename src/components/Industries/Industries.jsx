import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";

import "./Industries.css";

import industries from "./industriesData";
import IndustryCard from "./IndustryCard";

function Industries() {
  return (
    <section className="industries">
      <div className="industries-container">
        <h2>Industries</h2>

        <p className="industries-subtitle">
          Our cutting-edge technology and business solutions cater to diverse
          industries.
        </p>

        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={4}
          navigation={{
            nextEl: ".industry-next",
            prevEl: ".industry-prev",
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },

            768: {
              slidesPerView: 2,
            },

            1024: {
              slidesPerView: 3,
            },

            1400: {
              slidesPerView: 4,
            },
          }}
        >
          {industries.map((item, index) => (
            <SwiperSlide key={index}>
              <IndustryCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation */}

        <div className="industry-navigation">
          <button className="industry-prev">
            <FaChevronLeft />
          </button>

          <button className="industry-next">
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Industries;
