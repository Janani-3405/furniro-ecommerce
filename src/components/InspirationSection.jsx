import { Link } from "react-router-dom";
import { useState } from "react";
import { FaArrowRight, FaChevronRight } from "react-icons/fa";
import { inspirationSlides } from "../data/homeData";

function InspirationSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    const totalSlides = inspirationSlides.length;
    const activeSlide = inspirationSlides[activeIndex];
    const nextIndex = (activeIndex + 1) % totalSlides;
    const nextSlide = inspirationSlides[nextIndex];

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % totalSlides);
    };

    return (
        <section className="w-full bg-cream-light py-12 md:py-11 overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:pl-[100px] lg:pr-0 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Content */}
                <div className="lg:col-span-4">
                    <h2 className="text-dark font-bold text-3xl sm:text-[40px] leading-[1.2]">
                        50+ Beautiful rooms inspiration
                    </h2>
                    <p className="text-[#616161] text-base font-medium mt-2 mb-6 max-w-[368px]">
                        Our designer already made a lot of beautiful prototype of rooms that
                        inspire you
                    </p>
                    <Link
                        to="/shop"
                        className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold text-base px-9 py-3 transition-colors"
                    >
                        Explore More
                    </Link>
                </div>

                {/* Right Slider */}
                <div className="lg:col-span-8 relative flex flex-col sm:flex-row gap-6 items-start">
                    {/* Active Slide Image */}
                    <div className="relative w-full sm:w-[404px] h-[420px] sm:h-[582px] shrink-0 overflow-hidden bg-surface">
                        <img
                            src={activeSlide.image}
                            alt={activeSlide.title}
                            className="w-full h-full object-cover transition-all duration-500"
                        />

                        {/* Bottom-Left Overlay Card */}
                        <div className="absolute bottom-6 left-6 flex items-end">
                            <div className="bg-white/80 backdrop-blur-sm px-6 py-7 min-w-[200px]">
                                <p className="text-[#616161] text-sm sm:text-base font-medium flex items-center gap-2">
                                    <span>{activeSlide.number}</span>
                                    <span className="inline-block w-6 h-[1px] bg-[#616161]" />
                                    <span>{activeSlide.category}</span>
                                </p>
                                <h3 className="text-dark font-semibold text-2xl sm:text-[28px] mt-1">
                                    {activeSlide.title}
                                </h3>
                            </div>

                            <button
                                onClick={handleNext}
                                aria-label="Next room"
                                className="w-12 h-12 bg-primary hover:bg-primary-dark text-white flex items-center justify-center transition-colors cursor-pointer"
                            >
                                <FaArrowRight />
                            </button>
                        </div>
                    </div>

                    {/* Next Slide Preview + Dots */}
                    <div className="hidden sm:flex flex-col flex-1 min-w-[260px]">
                        <div
                            onClick={handleNext}
                            className="relative h-[486px] w-full overflow-hidden bg-surface cursor-pointer"
                        >
                            <img
                                src={nextSlide.image}
                                alt={nextSlide.title}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Dot Pagination */}
                        <div className="flex items-center gap-4 mt-10">
                            {inspirationSlides.map((slide, index) => {
                                const isActive = index === activeIndex;
                                return (
                                    <button
                                        key={slide.id}
                                        onClick={() => setActiveIndex(index)}
                                        aria-label={`Go to slide ${slide.number}`}
                                        className={`rounded-full flex items-center justify-center transition-all cursor-pointer ${isActive ? "w-7 h-7 border border-primary" : "w-3 h-3"
                                            }`}
                                    >
                                        <span
                                            className={`rounded-full ${isActive
                                                ? "w-2.5 h-2.5 bg-primary"
                                                : "w-2.5 h-2.5 bg-[#D8D8D8] hover:bg-primary/60"
                                                }`}
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Floating Next Chevron Button */}
                    <button
                        onClick={handleNext}
                        aria-label="Next slide"
                        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-primary shadow-md hover:bg-cream flex items-center justify-center transition-colors cursor-pointer"
                    >
                        <FaChevronRight />
                    </button>
                </div>
            </div>
        </section>
    );
}

export default InspirationSection;