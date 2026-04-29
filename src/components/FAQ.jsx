import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
    { q: "Do you really offer a free website design?", a: "Yes, we’re offering a full professional design for free to show what we can do for your business." },
    { q: "What if I don't like the mock-up?", a: "No worries. We won't start until you're 100% happy with the mock-up." },
    { q: "Is the SEO service really free for 3 months?", a: "Yes, it’s 100% free — we want you to see real results before investing." },
    { q: "How long until I see results?", a: "Most clients see calls within 2-6 weeks after SEO launch." },
    { q: "How do I know my investment will be worth it?", a: "We focus on measurable results — more calls, more leads, and real business growth." }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="lg:px-40 md:px-[60px] sm:px-[30px] px-[20px] md:py-20 py-15 bg-[#fafafa]">
            <h3 className="text-center heading md:text-[35px] text-[30px] leading-[1.2] font-semibold mb-10 text-headingclr">
                Frequently Asked <span className="text-primary">Questions</span></h3>
            <div className="xl:max-w-3xl lg:max-w-6xl w-full mx-auto space-y-3">
                {faqs.map((f, i) => (
                    <div
                        key={i}
                        className="bg-white rounded-sm overflow-hidden transition-all duration-300
                            border-l-2 border-r-1 border-t-1 border-b-1 border-l-primary border-r-[#d8d8d8]
                            border-t-[#d8d8d8] border-b-[#d8d8d8]"
                    >
                        <button
                            onClick={() => toggleFAQ(i)}
                            className="w-full flex justify-between items-center sm:px-6 px-4 py-5 text-left focus:outline-none cursor-pointer"
                        >
                            <span className="heading font-medium text-gray-700 text-[18px] leading-[1.1]">{f.q}</span>
                            <span className="text-[12px] ml-4 text-accent bg-[#5b83f0] rounded-full p-2 cursor-pointer">
                                {openIndex === i ? <FaMinus /> : <FaPlus />}
                            </span>
                        </button>
                        <div
                            className={`paragraph px-6 text-whitetext text-[17px] overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? "max-h-96 py-4" : "max-h-0"
                                }`}
                        >
                            <p>{f.a}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 text-center flex flex-col items-center">
                <a
                    href="#leadForm"
                    className="inline-block bg-gradient-to-r from-purple-500 to-indigo-500 
                    hover:from-indigo-500 hover:to-purple-500 
                    text-white/95 sm:px-10 px-6 py-[14px] rounded-full shadow-[0_0_20px_-5px_#765DFA] border border-black/6
                    transform hover:scale-101 transition-all duration-700 ease-in-out"
                >
                    <div className="heading sm:text-[24px] text-[16px] font-medium uppercase sm:tracking-tight tracking-tighter">
                        Get Your Free Full Website Design
                    </div>
                    <div className="paragraph sm:text-[14px] text-[12px] mt-[2px] text-bluetext flex flex-row items-center justify-center">
                        <span className="sm:block hidden mr-[2px] tracking-tight">Be Quick!</span>We’re only able to help out 3 Projects this month.
                    </div>
                </a>
                <a
                    href="https://calendly.com/tilakthapa/15-minute-discovery-call"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="heading mt-4 inline-block text-[18px] font-medium text-[#765DFA] relative 
                    after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px]
                    after:bg-[#765DFA] hover:after:w-full after:transition-all after:duration-300
                    hover:text-[#9b86ff] transition-colors duration-300"
                >
                    Book a Call →
                </a>
            </div>
        </section>
    );
}
