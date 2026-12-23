import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="relative w-full min-h-[500px] md:min-h-[650px] lg:min-h-[716px] bg-[#e5e2dc] bg-cover bg-center bg-no-repeat flex items-center justify-end px-4 sm:px-8 md:px-14 py-12"
      style={{ backgroundImage: "url('/images/hero.jpg')" }}
    >
      {/* Cream Content Card */}
      <div className="bg-cream rounded-[10px] w-full max-w-[643px] px-6 py-8 sm:px-10 sm:py-12 md:pt-14 md:pb-10">
        <p className="text-dark font-semibold tracking-[3px] text-sm sm:text-base mb-1">
          New Arrival
        </p>

        <h1 className="text-primary font-bold text-3xl sm:text-4xl md:text-[52px] leading-[1.2] mb-4">
          Discover Our <br className="hidden sm:block" /> New Collection
        </h1>

        <p className="text-dark text-sm sm:text-base md:text-lg leading-relaxed mb-8 md:mb-10">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
          tellus, luctus nec ullamcorper mattis.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-primary hover:bg-primary-dark text-white font-bold text-sm sm:text-base uppercase px-12 sm:px-16 py-4 sm:py-5 transition-colors"
        >
          Buy Now
        </Link>
      </div>
    </section>
  );
}

export default Hero;