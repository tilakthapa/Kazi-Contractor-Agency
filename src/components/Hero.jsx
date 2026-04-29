import { useState } from "react";
import logo from "../assets/logo.png"
import { heroImage } from "../assets";
import { img1, img2, img3, img4, img5 } from '../assets'
import { ChartNoAxesCombined, Users, DollarSign } from "lucide-react";
import { Menu, X } from "lucide-react";


export default function Hero() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <section className="relative overflow-hidden">
            {/* Beautiful Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#F8F4FF] via-[#EAE3FF] to-[#D6C8FF]"></div>

            {/* Decorative Glow Orbs */}
            <div className="absolute -top-32 -left-20 w-[400px] h-[400px] bg-[#C1B0FF] opacity-30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-[#B6A6FF] opacity-20 rounded-full blur-3xl animate-pulse"></div>

            <div className="relative xl:px-[140px] md:px-[60px] sm:px-[30px] px-[20px] py-6 z-10">
                {/* Header Section */}
                <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-3">
                        <img src={logo} alt="logo" height={120} width={120} />
                    </div>

                    {/* Desktop Button */}
                    <div className="flex items-center gap-4">
                        <a
                            href="https://calendly.com/tilakthapa/15-minute-discovery-call"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gradient-to-r from-indigo-500 to-purple-600 sm:flex hidden flex-row items-center
                                hover:from-purple-600 hover:to-indigo-500 text-[16px]
                                text-white px-5 py-[8px] rounded-full shadow-[0_0_20px_-5px_#765DFA]
                                transform hover:scale-101 transition-all duration-700 ease-in-out"
                        >
                            Schedule Intro Call
                        </a>

                        <button
                            className="block p-2 rounded-lg bg-[#e0d0fa] hover:bg-gray-200 transition cursor-pointer"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={26} className="text-indigo-600" /> : <Menu size={26} className="text-indigo-600" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`absolute top-25 xl:right-35 md:right-16 right-9 w-[200px] 
    bg-gradient-to-b from-indigo-50 via-purple-50 to-pink-50 
    backdrop-blur-md border border-white/30 rounded-xl shadow-xl overflow-hidden
    transition-all duration-500 ease-in-out z-50
    ${isMenuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}
                >
                    <ul className="heading flex flex-col text-left py-4">
                        <a
                            href="#services"
                            className="px-6 py-3 font-medium text-gray-700 hover:bg-indigo-100 transition-colors cursor-pointer"
                        >
                            Services
                        </a>
                        <a
                            href="#testimonials"
                            className="px-6 py-3 font-medium text-gray-700 hover:bg-purple-100 transition-colors cursor-pointer"
                        >
                            Testimonials
                        </a>
                        <a
                            href="#whychooseus"
                            className="px-6 py-3 font-medium text-gray-700 hover:bg-pink-100 transition-colors cursor-pointer"
                        >
                            Why Choose Us
                        </a>
                        <a
                            href="#portfolio"
                            className="px-6 py-3 font-medium text-gray-700 hover:bg-indigo-100 transition-colors cursor-pointer"
                        >
                            Portfolio
                        </a>
                    </ul>
                </div>

                {/* Main Hero Section */}
                <div className="w-full lg:pt-18 pt-14 pb-12 flex md:flex-row flex-col justify-between md:items-start items-center">
                    <div className="lg:w-[45%] md:w-[50%] w-full flex flex-col md:items-start items-center">
                        <div className="paragraph text-[#222222] lg:text-[17px] text-[14px] font-light md:text-left text-center">
                            Best Offer for <span className='text-[#060022] font-medium'>Construction</span> & <span className='text-[#060022] font-medium'>Remodeling</span> Pros:
                        </div>
                        <h1 className="heading lg:text-[40px] md:text-[30px] leading-[1.3] font-semibold text-headingclr mt-2 tracking-tight
                            text-[35px] md:text-left text-center">
                            <span className='underline underline-offset-6 decoration-3 decoration-yellow-400 text-black/90'>Free</span> Website Design & 3 Months SEO That Drive More <span className="text-[#7E5EFF]">Leads</span> & Accelerate Your Business <span className="text-[#7E5EFF]">Growth</span>
                        </h1>
                        {/* Features */}
                        <div className="heading mt-8 lg:text-[16px] text-[14px] md:block flex sm:flex-row flex-col items-center justify-center md:gap-0 gap-4">
                            <div className="flex items-start lg:gap-8 gap-4 md:mb-3 mb-0">
                                <div className="flex items-center gap-2">
                                    <ChartNoAxesCombined className="w-6 h-6 text-[#7E5EFF]" />
                                    <span className="font-medium uppercase text-gray-700 tracking-tight">More Traffic</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <DollarSign className="w-6 h-6 text-[#7E5EFF]" />
                                    <span className="font-medium uppercase text-gray-700 tracking-tight">Sell More Projects</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-6 h-6 text-[#7E5EFF]" />
                                <span className="font-medium uppercase text-gray-700 tracking-tight">Better Leads Quality</span>
                            </div>
                        </div>

                        {/* Social Proof */}
                        <a href='#testimonials' className=" mt-8 flex items-center md:justify-start justify-center
                            gap-4 bg-[#d9d9ff] bg-gradient-to-r from-indigo-300 via-purple-200 to-indigo-200
                            px-6 py-4 rounded-full shadow-md hover:shadow-lg transition-all duration-300">
                            <div className="flex -space-x-6">
                                {[img1, img2, img3, img4, img5].map((img, i) => (
                                    <img key={i} src={img} alt={`Client ${i + 1}`} className="w-12 h-12 rounded-full border-2 border-[#7E5EFF]" />
                                ))}
                            </div>

                            <div className="flex flex-col items-start">
                                <div className="flex items-center">
                                    <span className="font-semibold text-gray-800">5/5</span>
                                    <div className="flex ml-[2px]">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className="text-[14px]">⭐</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="text-sm mt-[2px] font-semibold text-gray-700">30+ Happy Clients</div>
                            </div>
                        </a>
                        <a
                            href="https://calendly.com/tilakthapa/15-minute-discovery-call"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gradient-to-r from-indigo-500 to-purple-600 flex flex-row items-center
                            hover:from-purple-600 hover:to-indigo-500 text-[20px] mt-8 sm:hidden
                            text-white px-8 py-[12px] rounded-full shadow-[0_0_20px_-5px_#765DFA]
                            transform hover:scale-101 transition-all duration-700 ease-in-out"
                        >
                            Schedule Intro Call
                        </a>
                    </div>

                    {/* Hero Image */}
                    <div className="relative md:w-[45%] sm:w-[80%] w-[90%] md:mt-0 mt-16">
                        <img src={heroImage} alt="hero" />
                        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[#F8F4FF]/10 rounded-3xl"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}
