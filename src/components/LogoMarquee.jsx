import { logo1, logo10, logo11, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9 } from "../assets";

const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9, logo10, logo11];

export default function LogoMarquee() {
    return (
        <section className="w-full overflow-hidden relative md:py-24 py-20">
            <div className="marquee-track flex flex-row items-center">
                {/* First row of logos */}
                <div className="flex shrink-0">
                    {logos.map((logo, i) => (
                        <div key={i} className="flex-shrink-0 mx-10">
                            <img
                                src={logo}
                                alt={`Logo ${i}`}
                                className="h-14 w-auto object-contain"
                            />
                        </div>
                    ))}
                </div>

                {/* Duplicate logos for smooth infinite loop */}
                <div className="flex shrink-0">
                    {logos.map((logo, i) => (
                        <div key={`dup-${i}`} className="flex-shrink-0 mx-10">
                            <img
                                src={logo}
                                alt={`Logo duplicate ${i}`}
                                className="h-14 w-auto object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
