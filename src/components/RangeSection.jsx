import { rangeCategories } from "../data/homeData";

function RangeSection() {
    return (
        <section className="max-w-[1236px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
            {/* Heading */}
            <div className="text-center mb-10 md:mb-14">
                <h2 className="text-dark font-bold text-2xl sm:text-[32px]">
                    Browse The Range
                </h2>
                <p className="text-[#666666] text-base sm:text-xl mt-1">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
            </div>

            {/* 3 Category Cards rendered dynamically with .map() */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5">
                {rangeCategories.map((item) => (
                    <div key={item.id} className="text-center group cursor-pointer">
                        <div className="overflow-hidden rounded-[10px] aspect-[381/480] bg-surface">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                        <h3 className="text-dark font-semibold text-xl sm:text-2xl mt-5 sm:mt-7">
                            {item.title}
                        </h3>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default RangeSection;