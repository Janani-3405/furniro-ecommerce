import {
    FaTrophy,
    FaCheckCircle,
    FaShippingFast,
    FaHeadset,
} from "react-icons/fa";

const features = [
    {
        id: 1,
        icon: FaTrophy,
        title: "High Quality",
        subtitle: "crafted from top materials",
    },
    {
        id: 2,
        icon: FaCheckCircle,
        title: "Warranty Protection",
        subtitle: "Over 2 years",
    },
    {
        id: 3,
        icon: FaShippingFast,
        title: "Free Shipping",
        subtitle: "Order over 150 $",
    },
    {
        id: 4,
        icon: FaHeadset,
        title: "24 / 7 Support",
        subtitle: "Dedicated support",
    },
];

function FeaturesBar() {
    return (
        <section className="w-full bg-[#FAF3EA] py-16 md:py-24">
            <div className="max-w-[1334px] mx-auto px-4 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((item) => {
                    const IconComponent = item.icon;
                    return (
                        <div key={item.id} className="flex items-center gap-3">
                            <IconComponent className="text-[44px] text-[#242424] shrink-0" />
                            <div>
                                <h3 className="text-[#242424] font-semibold text-xl sm:text-2xl">
                                    {item.title}
                                </h3>
                                <p className="text-muted font-medium text-base sm:text-lg">
                                    {item.subtitle}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default FeaturesBar;