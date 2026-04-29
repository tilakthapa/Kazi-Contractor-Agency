import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/navigation'
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import { TbTriangleFilled } from "react-icons/tb";
import { FaFacebookF } from "react-icons/fa6";
import { agon, banner, google, img1, img2, img3, img4, img5, img6, img7, img8 } from '../assets'
import LogoMarquee from './LogoMarquee'



export default function Testimonials() {
    const testimonials = [
        {
            name: "Michael Dawson",
            image: img2,
            profession: "Owner, Dawson Home Remodeling",
            text: "Kazi Contractor completely transformed our online presence. The new website looks clean, loads fast, and ranks higher than ever. We’re now getting steady inquiries every week. Couldn’t ask for a better team.",
        },
        {
            name: "Ryan Collins",
            image: img3,
            profession: "Marketing Manager, BuildRight Renovations",
            text: "Their SEO strategy worked like magic. Within 3 months, our business started showing up on Google’s first page. We now receive more qualified leads than we can handle!",
        },
        {
            name: "Carlos Rivera",
            image: img4,
            profession: "CEO, Rivera Custom Homes",
            text: "Before working with Kazi Contractor, our old website was outdated and barely got visitors. Now, our traffic and calls have doubled. The free SEO service they offered was a game changer!",
        },
        {
            name: "Ethan Cooper",
            image: img5,
            profession: "Co-Founder, Collins & Bros Construction",
            text: "They really understand the construction industry. The website design perfectly matches our brand, and we’re getting real local leads every week. Highly recommend Tilak and his team!",
        },
        {
            name: "Al Agon",
            image: img1,
            profession: "Project Manager, Elite Remodeling Works",
            text: "Kazi Contractor built a landing page for us that converts like crazy. Our ad spend finally started paying off. Professional, responsive, and very easy to work with.",
        },
        {
            name: "Liam Parker",
            image: img6,
            profession: "Marketing Director, SmartBuild Contractors",
            text: "We didn’t expect such quick results. Within weeks, our Google ranking improved and our phone started ringing more often. Their SEO knowledge is top-notch!",
        },
        {
            name: "David Lee",
            image: img7,
            profession: "Owner, Lee’s Home Innovations",
            text: "The team at Kazi Contractor delivered exactly what they promised — a website that actually brings clients. They guided us every step of the way with patience and expertise.",
        },
        {
            name: "Jack Miller",
            image: img8,
            profession: "Operations Head, Prime Renovators Inc.",
            text: "Honestly, this was the best decision we made this year. They didn’t just build us a website — they helped us grow our business online. We’ve seen real results!",
        },
    ];

    return (
        <section id="testimonials" className="xl:px-[140px] md:px-[60px] sm:px-[30px] px-[20px] overflow-hidden md:py-20 py-15 bg-[#fafafa]">
            <h3 className="heading text-headingclr md:text-[35px] text-[30px] leading-[1.2] font-semibold text-center">
                Don't Believe Us, <span className="text-primary">Believe Them</span>
            </h3>
            <p className="paragraph text-whitetext mt-2 max-w-2xl mx-auto text-center text-[18px]">
                Our clients’ success stories speak for themselves. Hear how real business owners achieved real growth with Kazi Contractor.
            </p>
            <div className="xl:mt-10 lg:mt-8 md:mt-6 mt-4 flex flex-col-reverse md:flex-row gap-6 bg-[#F9F5FF] rounded-2xl
                border-2 border-gray-200">
                <div className="md:w-[55%] w-full relative paragraph heading flex flex-col items-center justify-center xl:px-10 lg:px-8 px-6 py-6 text-center">
                    <p className='text-[20px] leading-[1.6] text-[#605e6e] mb-4 z-50'>
                        Al Agon, founder of <span className='font-semibold'>Mind Full Body Mastery</span>, has been working with Kazi Contractor for over three years. When we first met, his brand struggled with visibility and leads. Through strategic SEO and Google ranking optimization, his business now dominates search results and attracts consistent clients weekly.
                    </p>
                    <img src={agon} width={90} height={90} alt="agon" />
                    <FaQuoteLeft className="absolute top-2 left-6 text-[#e2e0ff] text-[140px] opacity-80" />
                </div>

                <div className="md:w-[45%] w-full rounded-2xl py-4 sm:px-6 px-4 text-center bg-white shadow-md relative border border-[#ece6ff]">
                    <div className="flex justify-center items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className="text-yellow-400 text-[16px]">⭐</span>
                        ))}
                        <span className="text-gray-700 text-[15px] font-bold">5/5</span>
                    </div>
                    <div className="relative mb-3 group rounded-xl overflow-hidden">
                        <video
                            src="/agonAl.mp4"
                            poster={banner}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full h-64 object-cover rounded-xl shadow-lg cursor-pointer"
                        ></video>
                    </div>

                    <div className="flex flex-row items-center justify-between px-[2px] flex-wrap">
                        <div className="flex flex-col items-start pb-[2px]">
                            <div className="heading text-[22px] font-semibold text-headingclr">
                                Al Agon
                            </div>
                            <div className="text-[14px] text-indigo-600 font-semibold -mt-1">
                                Agon's Mindful Body Mastery
                            </div>
                        </div>
                        <a
                            href="https://www.facebook.com/al.agon.7"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full bg-blue-600 text-white 
                                flex items-center justify-center shadow-md hover:bg-blue-700 hover:scale-110 
                                transition-transform duration-300"
                        >
                            <FaFacebookF className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>

            <LogoMarquee />


            <div className="relative w-full">
                <div className="relative flex flex-row items-center justify-center gap-y-8 gap-x-3 bg-[#F9F5FF] 
                    lg:p-12 sm:p-6 p-4 rounded-2xl shadow-md">
                    <div className="relative md:w-[75%] w-full mx-auto">
                        {/* Left Nav Button */}
                        <div className="absolute -left-6 top-1/2 transform -translate-y-1/2 z-10">
                            <div className="swiper-button-prev cursor-pointer bg-bluetext p-3 rounded-full shadow-md hover:bg-accent transition">
                                <ChevronLeft className="w-6 h-6 text-gray-700" />
                            </div>
                        </div>

                        {/* Right Nav Button */}
                        <div className="absolute -right-6 top-1/2 transform -translate-y-1/2 z-10">
                            <div className="swiper-button-next cursor-pointer bg-bluetext p-3 rounded-full shadow-md hover:bg-accent transition">
                                <ChevronRight className="w-6 h-6 text-gray-700" />
                            </div>
                        </div>

                        <Swiper
                            modules={[Navigation]}
                            navigation={{
                                nextEl: ".swiper-button-next",
                                prevEl: ".swiper-button-prev",
                            }}
                            spaceBetween={30}
                            slidesPerView={1}
                            className="mySwiper"
                        >
                            {testimonials.map((t, i) => (
                                <SwiperSlide key={i}>
                                    <div className="relative w-full xl:h-[55vh] md:h-[40vh] bg-gradient-to-r from-purple-500 
                                        to-indigo-500 md:rounded-l-2xl rounded-xl shadow-xl lg:px-8 lg:py-12 px-4 py-8 flex flex-col">
                                        {/* Rating Section */}
                                        <div className="flex items-start justify-between md:px-4 px-2 py-2 rounded-lg">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={t.image}
                                                    alt={t.name}
                                                    className="w-18 h-18 rounded-full border-2 border-purple-300"
                                                />
                                                <div className="flex flex-col">
                                                    <div className="text-white font-semibold text-[18px] uppercase tracking-tight">{t.name}</div>
                                                    <div className="flex items-center gap-x-2 -my-1">
                                                        <span className="heading text-white font-semibold text-lg">5.5 /</span>
                                                        <div className="flex text-yellow-400 text-xl">
                                                            {[...Array(5)].map((_, index) => (
                                                                <span key={index}>★</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <span className="heading text-white/80 text-[16px]">Facebook Review</span>
                                                </div>
                                            </div>

                                            <div className="hidden sm:flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full border-2 border-blue-500">
                                                <img
                                                    src={google}
                                                    alt="Google"
                                                    className="w-5 h-5"
                                                />
                                            </div>
                                        </div>

                                        {/* Review Text */}
                                        <p className="paragraph text-bluetext text-[20px] italic font-light md:px-6 px-4 md:mt-6 mt-4 leading-[1.6]">"{t.text}"</p>
                                        <FaQuoteRight className="absolute bottom-8 right-6 text-purple-400 text-4xl opacity-80" />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                    <div className="relative w-full xl:h-[55vh] h-[40vh] md:flex hidden flex-col justify-center overflow-hidden bg-gradient-to-r 
                    from-indigo-500 to-purple-500 rounded-r-2xl">

                        <div className="shadow lg:px-6 lg:p-10 px-4 p-6 text-start">
                            <div className="flex flex-row items-start">
                                <h3 className="heading text-4xl font-semibold text-white">92%</h3>
                                <TbTriangleFilled className='mt-2 ml-2 text-primary' />
                            </div>
                            <p className="paragraph font-light text-bluetext mt-2 text-[16px]">
                                More leads, higher conversions online
                            </p>
                        </div>

                        <div className="lg:px-6 lg:p-10 px-4 p-6 text-start">
                            <div className="flex flex-row items-start">
                                <h3 className="heading text-4xl font-semibold text-white">3X</h3>
                                <TbTriangleFilled className='mt-2 ml-2 text-primary' />
                            </div>
                            <p className="paragraph font-light text-bluetext mt-2 text-[16px]">
                                Inquiries tripled with funnel pages
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}