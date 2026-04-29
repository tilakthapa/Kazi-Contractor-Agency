import React, { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { Pagination } from "swiper/modules";
import "swiper/css/pagination";
import { googlebusiness, review, seo, socialmedia, webdesign, webdevelop } from "../assets";

export default function Services() {
    const services = [
        {
            title: "Web Design",
            image: webdesign,
            description:
                "We craft stunning, conversion-focused websites that reflect your brand and turn visitors into qualified leads. Designed with strategy and style to help your construction business stand out online.",
        },
        {
            title: "Web development",
            image: webdevelop,
            description:
                "Our team builds fast, secure, and responsive websites optimized for performance. From custom features to seamless user experiences, we develop sites built to grow your home remodeling business.",
        },
        {
            title: "Google SEO",
            image: seo,
            description:
                "We help your business rank higher on Google with proven SEO strategies. From keyword research to on-page optimization, we bring you consistent, qualified leads month after month.",
        },
        {
            title: "GBP Management",
            image: googlebusiness,
            description:
                "We fully optimize and manage your Google Business Profile to attract more local customers. Boost visibility, earn trust, and get more calls directly from Google Search and Maps.",
        },
        {
            title: "Review Management",
            image: review,
            description:
                "We help you collect, monitor, and showcase authentic customer reviews that build credibility. Strengthen your online reputation and stand out as the trusted choice for home services.",
        },
        {
            title: "Social Media Management",
            image: socialmedia,
            description:
                "We manage your social presence with strategic content and targeted engagement that attracts local homeowners. Build authority, stay active online, and generate steady leads from social platforms.",
        },
    ];

    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef(null);

    const handleServiceClick = (index) => {
        setActiveIndex(index);
        if (swiperRef.current) {
            swiperRef.current.slideTo(index); // smooth left-to-right slide transition
        }
    };

    return (
        <section id="services" className="xl:px-[140px] md:px-[60px] sm:px-[30px] px-[20px] overflow-hidden md:py-20 py-15 bg-[#F9F5FF]">
            <div className="lg:hidden block">
                <h3 className="heading text-headingclr md:text-[35px] text-[30px] leading-[1.2] font-semibold text-center">
                    Exclusive <span className="text-primary">Services</span> Crafted for Your Business Success
                </h3>
                <p className="paragraph text-whitetext mt-2 max-w-2xl mx-auto text-[18px] text-center">
                    Every service we provide is built to elevate your brand, drive growth, and help you stand out from the competition.
                </p>
            </div>
            <div className="w-full mx-auto flex flex-row items-start justify-between lg:mt-0 md:mt-12 mt-8">
                <div className="relative lg:w-[35%] w-[30%] md:block hidden">
                    <div className="lg:block hidden">
                        <h3 className="heading text-headingclr text-[35px] font-semibold leading-[1.2]">
                            Exclusive <span className="text-primary">Services</span> Crafted for Your Business Success
                        </h3>
                        <p className="paragraph text-whitetext mt-2 max-w-2xl mx-auto text-[18px]">
                            Every service we provide is built to elevate your brand, drive growth, and help you stand out from the competition.
                        </p>
                    </div>

                    <ul className="md:flex hidden flex-col gap-2 border-l-1 border-[#c1b4fa] mt-8 mr-12">
                        {services.map((service, index) => (
                            <li
                                key={index}
                                onClick={() => handleServiceClick(index)}
                                className={`heading cursor-pointer pl-2 py-2 text-[17px] border-l-4
                                transition-all duration-700 ease-in-out
                                ${activeIndex === index
                                        ? "text-black font-medium border-primary bg-[#eeebfd] rounded-sm"
                                        : "text-gray-400 border-transparent hover:text-black hover:border-[#bfb3ff] hover:bg-[#eeebfd]"
                                    }`}
                            >
                                {service.title}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right Column (Slider) */}
                <div className="overflow-hidden relative lg:w-[60%] md:w-[70%] w-full">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        slidesPerView={1}
                        spaceBetween={30}
                        onSwiper={(swiper) => (swiperRef.current = swiper)}
                        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                        className="rounded-2xl"
                        allowTouchMove={true} // ✅ allow sliding by mouse & finger
                        pagination={{ clickable: true }} // ✅ beautiful dots
                    >
                        {services.map((service, index) => (
                            <SwiperSlide key={index}>
                                <div className="bg-white rounded-2xl overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-80 object-cover"
                                    />
                                    <div className="px-6 pb-12 pt-6">
                                        <h3 className="heading text-2xl font-semibold text-gray-900 pb-2">
                                            {service.title}
                                        </h3>
                                        <p className="paragraph text-gray-600 pb-8 leading-relaxed">
                                            {service.description}
                                        </p>
                                        <a href="https://calendly.com/tilakthapa/15-minute-discovery-call" className="px-5 py-3 rounded-full text-[16px]
                                            bg-gradient-to-r from-indigo-500 to-purple-600 shadow-[0_0_20px_-5px_#765DFA] 
                                            hover:from-purple-600 hover:to-indigo-500 text-white 
                                            transform hover:scale-101 transition-all duration-700 ease-in-out">
                                            Book a Appointment
                                        </a>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
}
