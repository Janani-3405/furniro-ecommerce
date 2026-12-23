import Logo from "./Logo";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

function PageBanner({ title }) {
    return (
        <section
            className="relative w-full h-[240px] sm:h-[316px] bg-[#f5f2ed] bg-cover bg-center flex items-center justify-center overflow-hidden"
            style={{ backgroundImage: "url('/images/hero.jpg')" }}>
            {/* Blur + soft white overlay */}
            <div className="absolute inset-0 bg-white/55 backdrop-blur-[3px]" />

            {/* Title & Breadcrumb */}
            <div className="relative z-10 text-center px-4">
                <Logo className="w-12 h-8 mx-auto mb-1" />
                <h1 className="text-black font-medium text-4xl sm:text-[48px]">
                    {title}
                </h1>
                <p className="flex items-center justify-center gap-2 mt-2 text-sm sm:text-base">
                    <Link to="/" className="font-medium text-black hover:text-primary">
                        Home
                    </Link>
                    <FaChevronRight className="text-xs text-black" />
                    <span className="font-light text-black">{title}</span>
                </p>
            </div>
        </section>
    );
}

export default PageBanner;