import React from "react";
import { FaFacebookF } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400">
            <div className="xl:max-w-6xl max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-3 md:gap-0">

                {/* Left Section - Privacy & Terms */}
                <div className="heading flex gap-4">
                    <a href="" className="hover:text-white transition">Privacy</a>
                    <a href="" className="hover:text-white transition">Terms</a>
                </div>

                {/* Center Section - Copyright */}
                <div className="heading text-center text-sm md:text-base">
                    © {new Date().getFullYear()} Kazi Contractor Agency | All rights reserved
                </div>

                {/* Right Section - Social Icons */}
                <div className="flex gap-4">
                    <a
                        href="https://www.linkedin.com/in/tilakthapa/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#5640C8] transition"
                    >
                        <FaLinkedinIn className="w-4 h-4" />
                    </a>
                    <a
                        href="https://www.facebook.com/tilak.thapa.790788/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#5640C8] transition"
                    >
                        <FaFacebookF className="w-4 h-4" />
                    </a>
                </div>

            </div>
        </footer>
    );
}
