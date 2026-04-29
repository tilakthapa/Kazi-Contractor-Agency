import React, { useEffect, useState } from "react";
import { X, User, Mail } from "lucide-react";
import { popup } from "../assets";

export default function TimedPopup() {
    const [showPopup, setShowPopup] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [loading, setLoading] = useState(false);

    function Submit(e) {
        e.preventDefault();
        setLoading(true);

        const formEl = e.target;
        const formData = new FormData(formEl);

        fetch(
            "https://script.google.com/macros/s/AKfycbxHelKKjsPTA6fnPCkFgPcXhYhXQzQLCmCPvuQzDrLF0Ecj3KDxkQ5os49GzTTSNjpm_A/exec",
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

    const TIMER_DURATION = 3 * 24 * 60 * 60 * 1000; // 3 days in ms

    // Show popup after 7 seconds if not dismissed/submitted
    useEffect(() => {
        const emailSubmitted = localStorage.getItem("emailSubmitted");
        const popupDismissed = localStorage.getItem("popupDismissed");

        if (!emailSubmitted && !popupDismissed) {
            const timer = setTimeout(() => setShowPopup(true), 7000);
            return () => clearTimeout(timer);
        }
    }, []);

    // Handle popup close
    const handleClose = () => {
        setShowPopup(false);
        localStorage.setItem("popupDismissed", Date.now());
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem("emailSubmitted", "true");
        setShowPopup(false);
    };

    // Remove dismissed flag after 1 day
    useEffect(() => {
        const dismissedTime = localStorage.getItem("popupDismissed");
        if (dismissedTime && Date.now() - dismissedTime > 86400000) {
            localStorage.removeItem("popupDismissed");
        }
    }, []);

    // Countdown timer logic
    useEffect(() => {
        if (!showPopup) return;

        const endTime = localStorage.getItem("timerEnd") || Date.now() + TIMER_DURATION;
        localStorage.setItem("timerEnd", endTime);

        const interval = setInterval(() => {
            const remaining = endTime - Date.now();
            if (remaining <= 0) {
                localStorage.setItem("timerEnd", Date.now() + TIMER_DURATION); // reset timer
                setTimeLeft(TIMER_DURATION);
            } else {
                setTimeLeft(remaining);
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [showPopup]);

    // Convert ms to d/h/m/s
    const formatTime = (ms) => {
        const totalSeconds = Math.floor(ms / 1000);
        const days = Math.floor(totalSeconds / (24 * 3600));
        const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return `${days}d ${hours}h ${minutes}m ${seconds}s`;
    };

    if (!showPopup) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-80">
            <div className="bg-white w-full md:max-w-3xl sm:max-w-xl sm:rounded-xl md:rounded-lg rounded-md overflow-hidden flex
                flex-row shadow-2xl relative animate-fadeIn sm:mx-0 mx-6">
                {/* Left Side Image */}
                <div className="hidden md:w-[40%] bg-gradient-to-b from-indigo-400/50 to-indigo-500/70
                    md:flex items-center justify-center">
                    <img
                        src={popup}
                        alt="Team"
                        className="rounded-l-lg object-cover w-full h-full"
                    />
                </div>

                {/* Right Side Form */}
                <div className="md:w-[60%] sm:px-12 sm:py-12 px-6 py-8 flex flex-col justify-center text-center relative 
                    rounded-r-xl bg-gradient-to-br from-white via-indigo-50 to-purple-50 shadow-lg">
                    <button
                        className="absolute sm:top-6 sm:right-8 top-4 right-6 text-gray-400 hover:text-gray-600 cursor-pointer"
                        onClick={handleClose}
                    >
                        <X size={20} />
                    </button>

                    <div className="heading mb-2">
                        <h4 className="sm:text-[20px] text-[18px] font-bold text-[#222222]">
                            Get Your <span className="border-b-2 border-b-indigo-300">FREE</span>
                        </h4>
                        <h1 className="sm:text-[40px] text-[34px] font-extrabold -my-[10px] text-primary">
                            HOME PAGE
                        </h1>
                        <h4 className="sm:text-[20px] text-[18px] text-[#222222] font-semibold">
                            Design In Just <span className="border-b-2 border-b-indigo-300">24 Hours</span>
                        </h4>
                    </div>
                    <p className="paragraph text-gray-600 mb-6 text-[15px]">
                        See how your future website could look. We’ll email you for a few quick details
                        and deliver your homepage design within 24 hours.
                    </p>

                    <form onSubmit={Submit} className="space-y-3 md:px-6 sm:px-10 px-0">
                        <div className="flex items-center border border-indigo-200 rounded-lg px-3 py-2">
                            <User className="text-indigo-400 mr-2" size={18} />
                            <input
                                type="text"
                                name="name"
                                required
                                placeholder="Enter Your Name"
                                className="w-full outline-none text-sm bg-transparent"
                            />
                        </div>
                        <div className="flex items-center border border-indigo-200 rounded-lg px-3 py-2">
                            <Mail className="text-indigo-400 mr-2" size={18} />
                            <input
                                type="email"
                                name="email"
                                required
                                placeholder="Enter Your Email Address"
                                className="w-full outline-none text-sm bg-transparent"
                            />
                        </div>
                        <button
                            type="submit"
                            className="heading w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-2 cursor-pointer
                                rounded-lg font-bold hover:opacity-90 transition"
                            disabled={loading}
                        >
                            {loading ? "Sending..." : "Send"}
                        </button>

                        {/* Success Message Below Button */}
                        {isSubmitted && (
                            <p
                                className="text-green-700 italic md:text-[12px] font-paragraph text-[10px] text-center -my-2"
                            >
                                ✅ {successMessage}
                            </p>
                        )}
                    </form>

                    {/* Countdown timer below send button */}
                    <div className="mt-6 flex justify-center space-x-2">
                        {(() => {
                            const totalSeconds = Math.floor(timeLeft / 1000);
                            const days = Math.floor(totalSeconds / (24 * 3600));
                            const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
                            const minutes = Math.floor((totalSeconds % 3600) / 60);
                            const seconds = totalSeconds % 60;

                            const timeUnits = [
                                { label: "D", value: days },
                                { label: "H", value: hours },
                                { label: "M", value: minutes },
                                { label: "S", value: seconds },
                            ];

                            return timeUnits.map((unit, index) => (
                                <React.Fragment key={index}>
                                    <div className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-white 
                                        px-[1px] sm:py-[6px] py-[5px] rounded-md shadow-md sm:min-w-[50px] min-w-[40px] flex items-center justify-center space-x-[2px]">
                                        <span className="sm:text-[16px] text-[14px] font-medium">{unit.value.toString().padStart(2, "0")}</span>
                                        <span className="text-[12px] font-normal -mb-[2px]">{unit.label}</span>
                                    </div>
                                    {index < timeUnits.length - 1 && (
                                        <div className="text-gray-500 font-bold text-lg flex items-center">:</div>
                                    )}
                                </React.Fragment>
                            ));
                        })()}
                    </div>
                </div>
            </div>
        </div>
    );
}
