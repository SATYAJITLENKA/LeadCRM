"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function Testimonials() {
  const testimonials = [
    {
      text: "Reliable Data Sync I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
      name: "David Fincher",
      src: "https://img.leadcrm.io/wp-content/uploads/2025/07/18160607/olivia.jpg",
    },
    {
      text: "My experience with LeadCRM has been excellent. It has streamlined my workflow, improved lead tracking, and made follow-ups more efficient. The responsive customer support is a big plus. Highly recommend it for reliable lead management!",
      name: "Lillian Williams",
      src: "https://img.leadcrm.io/wp-content/uploads/2025/02/18121000/Avatar-Users2_17.png",
    },
    {
      text: "Reliable Data Sync I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
      name: "Michael",
      src: "https://img.leadcrm.io/wp-content/uploads/2025/02/18095636/Avatar-Users2_50.png",
    },
       {
      text: "My experience with LeadCRM has been excellent. It has streamlined my workflow, improved lead tracking, and made follow-ups more efficient. The responsive customer support is a big plus. Highly recommend it for reliable lead management!",
      name: "Lillian Williams",
      src: "https://img.leadcrm.io/wp-content/uploads/2025/02/18121000/Avatar-Users2_17.png",
    },
    {
      text: "Reliable Data Sync I've only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.",
      name: "Michael",
      src: "https://img.leadcrm.io/wp-content/uploads/2025/02/18095636/Avatar-Users2_50.png",
    },
  ];

  return (
    <section className="w-full bg-white py-20 relative overflow-visible">
      <div className="max-w-7xl mx-auto px-6 relative overflow-visible">

        <div className="absolute right-6 top-10 md:top-0 flex items-center gap-3 z-20">
          <button
            className="swiper-button-prev-custom w-10 h-10 flex items-center justify-center 
            bg-white border border-gray-300 rounded-full shadow hover:bg-gray-100"
          >
            <svg width="18" height="18" stroke="#0b0a3f" strokeWidth="2" fill="none" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            className="swiper-button-next-custom w-10 h-10 flex items-center justify-center 
            bg-[#0b0a3f] text-white rounded-full shadow hover:bg-[#1a1a5e]"
          >
            <svg width="18" height="18" stroke="white" strokeWidth="2" fill="none" viewBox="0 0 24 24">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <h2 className="text-3xl font-bold text-[#1a3e62]">
          What people are saying about LeadCRM
        </h2>

        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mt-14 overflow-visible"
        >
          {testimonials.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[#f7f2fb] rounded-2xl p-8 shadow-sm h-[450px]">
                <p className="text-gray-700 leading-relaxed">{t.text}</p>

                <div className="flex items-center gap-1 mt-4">
                  <img
                    src="https://img.leadcrm.io/wp-content/uploads/2025/02/18104714/capterra-icon.png"
                    alt="icon"
                    width={20}
                    height={20}
                  />
                  <Stars />
                </div>

                <div className="mt-8 pt-4 border-t border-gray-300 flex items-center gap-4">
                  <img
                    src={t.src}
                    alt={t.name}
                    width={45}
                    height={45}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-[#1a3e62]">{t.name}</p>
                    <p className="text-gray-500 text-sm">On Capterra</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

function Stars() {
  return (
    <div className="flex text-yellow-500">
      <span>★</span>
      <span>★</span>
      <span>★</span>
      <span>★</span>
      <span>★</span>
    </div>
  );
}
