"use client";

import React, { useEffect, useCallback, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import QuoteIcon from "@/public/icons/quote"; // ensure this path is correct
import { MoveLeft, MoveRight } from "lucide-react";

const testimonials = [
  {
    rating: 5,
    logo: "/images/logo.png",
    text: "This platform helped us audit faster and maintain quality standards easily.",
    name: "Alesha Beckon",
    avatar: "/images/avater-1.png",
  },
  {
    rating: 5,
    logo: "/images/logo.png",
    text: "AI monitoring in CI? Game-changer for our agile workflows",
    name: "Alyssa Rojas",
    avatar: "/images/avater-2.png",
  },
  {
    rating: 5,
    logo: "/images/logo.png",
    text: "AI monitoring in CI? Game-changer for our agile workflows",
    name: "Ken Graves",
    avatar: "/images/avater-3.png",
  },
  {
    rating: 5,
    logo: "/images/logo.png",
    text: "The automated compliance checks have reduced our audit time by 60%. Incredible ROI!",
    name: "Sarah Chen",
    avatar: "/images/avater-1.png",
  },
  {
    rating: 5,
    logo: "/images/logo.png",
    text: "Finally, a QA tool that understands our workflow. The real-time monitoring is exactly what we needed.",
    name: "Marcus Rodriguez",
    avatar: "/images/avater-2.png",
  },
];

export default function TrustedByQa() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 text-[#1D1F2C] mb-4 px-4 py-1 bg-[#F3F2FA] rounded-full text-sm font-medium">
          <span className="w-2 h-2 bg-[#5C4EC9] rounded-full" />
          Testimonials
        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold text-[#070707] mb-3 leading-snug md:py-4">
          Trusted by QA Experts <br className="hidden sm:block" /> Around the
          Globe
        </h2>
        <p className="text-sm sm:text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Consultants and teams love our platform for its simplicity, structure,
          and seamless real-time compliance monitoring.
        </p>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4 sm:gap-6 px-4 sm:px-6">

            {testimonials.map((item, index) => (
              <div
                key={index}
                className="min-w-0 flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_33.3333%] bg-white border border-gray-200 rounded-xl p-4 sm:p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.379 2.455a1 1 0 00-.364 1.118l1.286 3.967c.3.921-.755 1.688-1.54 1.118l-3.379-2.455a1 1 0 00-1.176 0l-3.379 2.455c-.784.57-1.838-.197-1.539-1.118l1.285-3.967a1 1 0 00-.364-1.118L2.049 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
                      </svg>
                    ))}
                  </div>

                  {/* Company */}
                  <div className="flex items-center justify-between mb-4">
                    <Image src={item.logo} width={90} height={40} alt="logo" />
                  </div>
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base md:text-lg text-[#4A4C56] leading-[140%] mt-5 md:mt-9 mb-10 md:mb-[70px] text-start select-none">
                  {item.text}
                </p>

                {/* Profile */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-[#1D1F2C] select-none">
                        {item.name}
                      </p>
                    </div>
                  </div>
                  <QuoteIcon className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-6 sm:mt-8 px-2 sm:px-0">
          <button
            onClick={scrollPrev}
            disabled={!canScrollPrev}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#5C4EC9] hover:bg-transparent border border-[#5C4EC9] text-white hover:text-gray-900 transition ease-in duration-200 cursor-pointer"
          >
            <MoveLeft size={18} />
          </button>
          <button
            onClick={scrollNext}
            disabled={!canScrollNext}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#5C4EC9] hover:bg-transparent border border-[#5C4EC9] text-white hover:text-gray-900 transition ease-in duration-200 cursor-pointer"
          >
            <MoveRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
