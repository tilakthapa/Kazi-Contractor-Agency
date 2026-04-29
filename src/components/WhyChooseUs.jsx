import React from "react";

export default function WhyChooseUs() {
    return (
        <section id="whychooseus" className="xl:px-[140px] md:px-[60px] sm:px-[30px] px-[20px] md:py-20 py-15 bg-[#F9F5FF] flex lg:flex-row flex-col justify-center items-center gap-10 overflow-hidden">
            {/* Left Section */}
            <div className="lg:max-w-md w-full flex flex-col lg:items-start items-center">
                <button className="border border-gray-300 rounded-full text-xs px-3 py-1 mb-4 text-gray-700">
                    BUILD FOR BUILDERS
                </button>
                <h3 className="heading text-headingclr md:text-[35px] text-[30px] leading-[1.2] font-semibold">
                    Why People <span className="text-primary">Choose<br /></span> Us for Digital World
                </h3>
                <p className="paragraph text-whitetext mt-2 max-w-2xl mx-auto text-[18px] lg:text-left text-center">
                    Our team blends design expertise with proven SEO strategies to help you dominate your local market and attract high-value clients.
                </p>
                <div className="pt-12">
                    <a
                        href="#leadForm"
                        className="heading bg-gradient-to-r from-purple-500 to-indigo-500 
                        hover:from-indigo-500 hover:to-purple-500 cursor-pointer
                        text-white px-7 py-4 rounded-full shadow-[0_0_20px_-5px_#765DFA] text-[18px]
                        transform hover:scale-101 transition-all duration-700 ease-in-out"
                    >
                        Get Your Free Website Design
                    </a>
                </div>
            </div>

            {/* Right Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">
                <div className="bg-[#fafafa] shadow-sm rounded-xl p-6">
                    <div className="flex flex-col">
                        <div className="text-2xl mb-2">🏗️</div>
                        <h3 className="heading font-medium text-[18px] text-headingclr mb-1">Specialized</h3>
                        <p className="paragraph text-gray-600 text-[15px]">
                            We focus solely on the home construction and remodeling industry for unmatched precision.
                        </p>
                    </div>
                </div>

                <div className="bg-[#fafafa] shadow-sm rounded-xl p-6">
                    <div className="flex flex-col">
                        <div className="text-2xl mb-2">📈</div>
                        <h3 className="heading font-medium text-[18px] text-headingclr mb-1">Proven track record</h3>
                        <p className="paragraph text-gray-600 text-[15px]">
                            Our clients see consistent increases in qualified leads and long-term online visibility.
                        </p>
                    </div>
                </div>

                <div className="bg-[#fafafa] shadow-sm rounded-xl p-6">
                    <div className="flex flex-col">
                        <div className="text-2xl mb-2">⚡</div>
                        <h3 className="heading font-medium text-[18px] text-headingclr mb-1">Fast Turnaround</h3>
                        <p className="paragraph text-gray-600 text-[15px]">
                            Expect premium-quality design and performance — delivered quickly and efficiently.
                        </p>
                    </div>
                </div>

                <div className="bg-[#fafafa] shadow-sm rounded-xl p-6">
                    <div className="flex flex-col">
                        <div className="text-2xl mb-2">🎯</div>
                        <h3 className="heading font-medium mb-1 text-[18px] text-headingclr">Lead-Focused</h3>
                        <p className="paragraph text-gray-600 text-[15px]">
                            Every element is crafted to capture attention and convert visitors into real clients.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
