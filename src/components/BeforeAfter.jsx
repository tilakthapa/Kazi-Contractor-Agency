import React from "react";
import {
    arrow,
    chapter,
    lenner,
    logo,
    luxury,
    tylor,
    website1,
    website11,
    website2,
    website22,
    website3,
    website33,
    website4,
    website44,
} from "../assets";

const projects = [
    {
        before: website11,
        after: website1,
        title: "Hello Chapter",
        industry: "Renovation",
        result: "Boosted engagement by 42%",
        link: "https://www.hellochapter.com/",
        logo: chapter
    },
    {
        before: website22,
        after: website2,
        title: "Taylor Morrison",
        industry: "Real Estate",
        result: "Modern UX for better lead flow",
        link: "https://www.taylormorrison.com/",
        logo: tylor
    },
    {
        before: website33,
        after: website3,
        title: "Luxury KB LLC",
        industry: "Remodeling",
        result: "Improved load speed & design",
        link: "https://luxurykbllc.com/",
        logo: luxury
    },
    {
        before: website44,
        after: website4,
        title: "Lennar Homes",
        industry: "Construction",
        result: "Enhanced mobile experience",
        link: "https://www.lennar.com/",
        logo: lenner
    },
];

export default function BeforeAfter() {
    return (
        <section id="portfolio" className="xl:px-[140px] md:px-[60px] sm:px-[30px] px-[20px] md:py-20 py-15 bg-gradient-to-b from-[#000000] via-[#1a1440] to-[#0D0243] overflow-hidden text-white">
            <div className="w-full mx-auto text-center">
                <h3 className="heading text-white md:text-[35px] text-[30px] leading-[1.2] font-semibold text-center">
                    Turning Outdated Sites Into{" "}
                    <span className="text-[#765DFA]">Lead Machines</span>
                </h3>
                <p className="paragraph font-light text-bluetext mt-2 max-w-2xl mx-auto text-center text-[18px]">
                    We redesign outdated websites into high-performing digital experiences
                    that convert visitors into clients.
                </p>

                {/* Grid */}
                <div className="md:mt-16 sm:mt-10 mt-8 grid grid-cols-1 md:grid-cols-2 sm:gap-12 gap-8">
                    {projects.map((proj, index) => (
                        <a
                            key={index}
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex flex-col bg-[#1c1b2a]/70 border border-[#3b3b54] hover:border-[#765DFA] sm:p-6 p-4 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:shadow-[0_0_25px_-5px_#765dfa80]"
                        >
                            {/* Title */}
                            <div className="relative w-full flex items-start justify-between mb-4">
                                <div className="w-[50%] flex flex-row items-center">
                                    <img src={proj.logo} alt="logo" className="bg-white rounded-sm sm:block hidden" width={50} height={50} />
                                    <div className="ml-3 flex flex-col items-start">
                                        <h5 className="heading text-[16px] font-medium text-white text-start">
                                            {proj.title}
                                        </h5>
                                        <p className="text-sm text-gray-400">{proj.industry}</p>
                                    </div>
                                </div>
                                <span className="w-[50%] text-[13px] text-[#d0c6ff] bg-[#221757] px-3 py-1 rounded-full">
                                    {proj.result}
                                </span>
                            </div>

                            {/* Before / After Images */}
                            <div className="flex flex-row items-center justify-between md:gap-4 gap-2">
                                <div className="w-1/2 relative overflow-hidden sm:rounded-lg rounded-md">
                                    <img
                                        src={proj.before}
                                        alt="Before"
                                        className="w-full rounded-lg opacity-90 group-hover:opacity-100 transition duration-300"
                                    />
                                    <span className="absolute bottom-2 left-2 bg-[#000000a0] heading text-[14px] px-3 py-1 rounded-full">
                                        Before
                                    </span>
                                </div>

                                <div className="flex justify-center items-center md:w-[50px] w-[30px]">
                                    <img src={arrow} alt="Arrow" width={40} height={40} />
                                </div>

                                <div className="w-1/2 relative overflow-hidden sm:rounded-lg rounded-md">
                                    <img
                                        src={proj.after}
                                        alt="After"
                                        className="w-full rounded-lg transform transition duration-300 group-hover:scale-[1.03]"
                                    />
                                    <span className="absolute bottom-2 left-2 bg-[#765DFA] heading text-[14px] px-3 py-1 rounded-full">
                                        After
                                    </span>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="mt-20 text-center">
                    <h5 className="heading text-[22px] mb-4 font-medium text-gray-200">
                        Want to transform your old website into something powerful?
                    </h5>
                    <a
                        href="#leadForm"
                        className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 
                        hover:from-indigo-500 hover:to-purple-500 cursor-pointer
                        text-white rounded-full shadow-[0_0_20px_-5px_#765DFA] text-[18px]
                        transform hover:scale-101 transition-all duration-700 ease-in-out"
                    >
                        Get a Free Redesign Audit
                    </a>
                    <span className="text-bluetext text-sm ml-4">
                        Or{" "}
                        <a
                            href="https://calendly.com/tilakthapa/15-minute-discovery-call"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="heading mt-4 inline-block text-[16px] font-light text-[#e1daff] relative 
                            after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px]
                            after:bg-[#765DFA] hover:after:w-full after:transition-all after:duration-300
                            hover:text-[#9b86ff] transition-colors duration-300 ml-1"
                        >
                            Book a Call →
                        </a>
                    </span>
                </div>
            </div>
        </section>
    );
}
