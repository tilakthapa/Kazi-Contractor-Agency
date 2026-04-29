import React, { useState } from "react";
import { FaUser, FaBuilding, FaEnvelope, FaCity } from "react-icons/fa";
import { Lock } from "lucide-react";

export default function LeadForm() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [loading, setLoading] = useState(false);

    function Submit(e) {
        e.preventDefault();
        setLoading(true);

        const formEl = e.target;
        const formData = new FormData(formEl);

        fetch(
            "https://script.google.com/macros/s/AKfycbzxXTfpoMUKu0bHJEkc0UJRXCr9ZQ05xJMRPu2LOLJZrumtrxAQ79Acq8cNqC_cRl-9/exec",
            {
                method: "POST",
                body: formData,
            }
        )
            .then((res) => res.json())
            .then((data) => {
                // instantly clear fields
                setTimeout(() => formEl.reset(), 10);

                // delay success message appearance by 1s
                setTimeout(() => {
                    setIsSubmitted(true);
                    setSuccessMessage(data.message);
                    setLoading(false);

                    // hide message after 3s
                    setTimeout(() => {
                        setIsSubmitted(false);
                    }, 3000);
                }, 1000);
            })
            .catch((error) => {
                console.error(error);
                setLoading(false);
            });
    }

    return (
        <section id="leadForm" className="md:py-20 py-15 sm:px-[30px] px-[10px] md:px-[60px] bg-[#fafafa] md:m-0 mx-4">
            <div className="xl:max-w-2xl md:max-w-4xl w-full mx-auto bg-white sm:shadow-xl shadow-md rounded-2xl md:px-14 sm:px-10 px-5 py-10">
                <div className="relative w-full flex flex-col justify-center items-center">
                    <h3 className="paragraph text-headingclr md:text-[35px] text-[30px] leading-[1.2] font-semibold mb-1 text-center tracking-tight">
                        Claim Your <span className="text-primary">Free</span> Website Design
                    </h3>
                    <p className="paragraph text-[18px] max-w-md text-whitetext mb-8 text-center">
                        Fill out the form, and we’ll send you an email to schedule a meeting and start your full website design.
                    </p>
                </div>

                <form onSubmit={Submit} className="space-y-5">
                    <div className="paragraph grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Name */}
                        <div className="relative">
                            <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300" />
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="Full Name"
                                autoComplete="off"
                                className="w-full pl-10 pr-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                            />
                        </div>

                        {/* Business Name */}
                        <div className="relative">
                            <FaBuilding className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300" />
                            <input
                                type="text"
                                name="business"
                                required
                                placeholder="Business Name"
                                autoComplete="off"
                                className="w-full pl-10 pr-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                            />
                        </div>

                        {/* Email */}
                        <div className="relative md:col-span-2">
                            <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300" />
                            <input
                                type="email"
                                name="email"
                                required
                                placeholder="Valid Email Addresss"
                                autoComplete="off"
                                className="w-full pl-10 pr-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                            />
                        </div>

                        {/* City */}
                        <div className="relative md:col-span-2">
                            <FaCity className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-300" />
                            <input
                                type="text"
                                name="city"
                                placeholder="City / Location"
                                autoComplete="off"
                                className="w-full pl-10 pr-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                            />
                        </div>
                    </div>

                    <textarea
                        name="message"
                        placeholder="What is your biggest web or lead-generation challenge now?"
                        autoComplete="off"
                        className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                        rows={4}
                    />

                    <div className="flex flex-col items-center md:items-start gap-4">
                        <div className="flex flex-col md:flex-row items-center gap-4 w-full">
                            <button
                                type="submit"
                                className={`heading bg-gradient-to-r from-purple-500 to-indigo-500 
                                hover:from-indigo-500 hover:to-purple-500 cursor-pointer
                                text-white px-6 py-3 rounded-full shadow-[0_0_20px_-5px_#765DFA]
                                transform hover:scale-101 transition-all duration-700 ease-in-out`}
                                disabled={loading}
                            >
                                {loading ? "Sending..." : "Send Free Website Design"}
                            </button>

                            <span className="text-gray-500 text-sm">
                                Or{" "}
                                <a
                                    href="https://calendly.com/tilakthapa/15-minute-discovery-call"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="heading mt-4 inline-block text-[16px] font-medium text-[#765DFA] relative 
                                    after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px]
                                    after:bg-[#765DFA] hover:after:w-full after:transition-all after:duration-300
                                    hover:text-[#9b86ff] transition-colors duration-300"
                                >
                                    Book a Call →
                                </a>
                            </span>
                        </div>

                        {/* Success Message Below Button */}
                        {isSubmitted && (
                            <p
                                className="text-green-700 mt-2 text-[16px] italic font-[400] xl:text-[14px] lg:text-[10px] font-paragraph
                                sm:text-[12px] transition-opacity duration-700 ease-in-out text-center md:text-left"
                            >
                                ✅ {successMessage}
                            </p>
                        )}
                    </div>

                    <div className="paragraph flex items-center justify-start sm:text-[15px] text-[13px] text-black/40 mt-2 font-normal leading-[1.3]">
                        <Lock className="w-4 h-4 mr-2 text-blue-300" />
                        <span>We respect your privacy. By submitting you agree to be contacted.</span>
                    </div>
                </form>
            </div>
        </section>
    );
}
