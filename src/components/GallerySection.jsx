import { galleryImages } from "../data/homeData";

function GallerySection() {
    return (
        <section className="py-14 md:py-20 overflow-hidden">
            {/* Heading */}
            <div className="text-center px-4 mb-6 md:mb-8">
                <p className="text-[#616161] font-semibold text-base sm:text-xl">
                    Share your setup with
                </p>
                <h2 className="text-dark font-bold text-3xl sm:text-[40px] mt-1">
                    #FurniroFurniture
                </h2>
            </div>

            {/* Responsive Collage Grid */}
            {/* Desktop: Asymmetric 3-group layout matching Figma */}
            <div className="hidden lg:grid grid-cols-12 gap-4 items-center max-w-[1440px] mx-auto">
                {/* Left Group (4 images) */}
                <div className="col-span-5 space-y-4">
                    <div className="grid grid-cols-12 gap-4 items-end">
                        <img
                            src={galleryImages[0].image}
                            alt={galleryImages[0].alt}
                            className="col-span-3 h-[310px] w-full object-cover"
                        />
                        <img
                            src={galleryImages[1].image}
                            alt={galleryImages[1].alt}
                            className="col-span-9 h-[250px] w-full object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-12 gap-4 items-start">
                        <img
                            src={galleryImages[5].image}
                            alt={galleryImages[5].alt}
                            className="col-span-5 h-[260px] w-full object-cover"
                        />
                        <img
                            src={galleryImages[6].image}
                            alt={galleryImages[6].alt}
                            className="col-span-7 h-[200px] w-full object-cover"
                        />
                    </div>
                </div>

                {/* Center Tall Image */}
                <div className="col-span-2">
                    <img
                        src={galleryImages[2].image}
                        alt={galleryImages[2].alt}
                        className="h-[360px] w-full object-cover"
                    />
                </div>

                {/* Right Group (4 images) */}
                <div className="col-span-5 space-y-4">
                    <div className="grid grid-cols-12 gap-4 items-end">
                        <img
                            src={galleryImages[3].image}
                            alt={galleryImages[3].alt}
                            className="col-span-6 h-[270px] w-full object-cover"
                        />
                        <img
                            src={galleryImages[4].image}
                            alt={galleryImages[4].alt}
                            className="col-span-6 h-[320px] w-full object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-12 gap-4 items-start">
                        <img
                            src={galleryImages[7].image}
                            alt={galleryImages[7].alt}
                            className="col-span-5 h-[220px] w-full object-cover"
                        />
                        <img
                            src={galleryImages[8].image}
                            alt={galleryImages[8].alt}
                            className="col-span-7 h-[180px] w-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Mobile & Tablet Grid */}
            <div className="lg:hidden grid grid-cols-2 sm:grid-cols-3 gap-3 px-4">
                {galleryImages.slice(0, 6).map((item) => (
                    <img
                        key={item.id}
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-44 sm:h-52 object-cover"
                    />
                ))}
            </div>
        </section>
    );
}

export default GallerySection;