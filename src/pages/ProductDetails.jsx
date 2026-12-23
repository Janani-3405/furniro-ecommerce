import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    FaChevronRight,
    FaStar,
    FaStarHalfAlt,
    FaRegStar,
    FaFacebook,
    FaLinkedin,
    FaTwitter,
} from "react-icons/fa";
import ProductCard from "../components/ProductCard";

const sizes = ["L", "XL", "XS"];
const colors = [
    { name: "Purple", hex: "#816DFA" },
    { name: "Black", hex: "#000000" },
    { name: "Gold", hex: "#B88E2F" },
];

function renderStars(rating = 0) {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (rating >= i) {
            stars.push(<FaStar key={i} className="text-[#FFC700]" />);
        } else if (rating >= i - 0.5) {
            stars.push(<FaStarHalfAlt key={i} className="text-[#FFC700]" />);
        } else {
            stars.push(<FaRegStar key={i} className="text-[#FFC700]" />);
        }
    }
    return stars;
}

function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [activeImage, setActiveImage] = useState("");
    const [selectedSize, setSelectedSize] = useState("L");
    const [selectedColor, setSelectedColor] = useState(colors[0].hex);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("description");
    const [addedMsg, setAddedMsg] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProduct() {
            try {
                setLoading(true);
                setError("");
                setAddedMsg(false);
                setQuantity(1);
                window.scrollTo({ top: 0, behavior: "smooth" });

                // Fetch single product by ID
                const res = await fetch(`https://dummyjson.com/products/${id}`);
                if (!res.ok) throw new Error("Product not found");
                const data = await res.json();

                setProduct(data);
                setActiveImage(data.images?.[0] || data.thumbnail);

                // Fetch related products from same category
                const relRes = await fetch(
                    `https://dummyjson.com/products/category/${data.category}`
                );
                if (relRes.ok) {
                    const relData = await relRes.json();
                    const filtered = (relData.products || [])
                        .filter((item) => item.id !== data.id)
                        .slice(0, 4);
                    setRelatedProducts(filtered);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setAddedMsg(true);
        setTimeout(() => setAddedMsg(false), 2000);
    };

    if (loading) {
        return (
            <p className="text-center text-muted py-28 text-lg">
                Loading product details...
            </p>
        );
    }

    if (error || !product) {
        return (
            <div className="text-center py-28 px-4">
                <p className="text-badge-sale text-xl mb-4">
                    {error || "Product not found"}
                </p>
                <Link
                    to="/shop"
                    className="inline-block border border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 font-medium transition-colors"
                >
                    Back to Shop
                </Link>
            </div>
        );
    }

    const gallery = product.images?.length ? product.images : [product.thumbnail];
    const reviews = product.reviews || [];

    return (
        <main>
            {/* Breadcrumb Bar */}
            <section className="w-full bg-[#F9F1E7]">
                <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-wrap items-center gap-3 sm:gap-5 text-sm sm:text-base">
                    <Link to="/" className="text-[#9F9F9F] hover:text-primary">
                        Home
                    </Link>
                    <FaChevronRight className="text-xs text-black" />
                    <Link to="/shop" className="text-[#9F9F9F] hover:text-primary">
                        Shop
                    </Link>
                    <FaChevronRight className="text-xs text-black" />
                    <span className="w-[2px] h-6 bg-[#9F9F9F]" />
                    <span className="text-black font-medium">{product.title}</span>
                </div>
            </section>

            {/* Main Product Section */}
            <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                {/* Left: Thumbnails + Main Image */}
                <div className="flex flex-col-reverse sm:flex-row gap-4 sm:gap-6">
                    {/* Thumbnails */}
                    <div className="flex sm:flex-col gap-3 sm:gap-5 overflow-x-auto sm:overflow-visible">
                        {gallery.slice(0, 4).map((imgUrl, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveImage(imgUrl)}
                                className={`w-20 h-20 rounded-[10px] bg-[#F9F1E7] overflow-hidden shrink-0 border-2 transition-colors cursor-pointer ${activeImage === imgUrl
                                    ? "border-primary"
                                    : "border-transparent hover:border-primary/40"
                                    }`}
                            >
                                <img
                                    src={imgUrl}
                                    alt={`${product.title} view ${index + 1}`}
                                    className="w-full h-full object-contain p-1"
                                />
                            </button>
                        ))}
                    </div>

                    {/* Main Active Image */}
                    <div className="flex-1 bg-[#F9F1E7] rounded-[10px] h-[340px] sm:h-[480px] flex items-center justify-center overflow-hidden p-4">
                        <img
                            src={activeImage}
                            alt={product.title}
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>

                {/* Right: Product Info */}
                <div>
                    <h1 className="text-black text-3xl sm:text-[42px] font-normal leading-tight">
                        {product.title}
                    </h1>
                    <p className="text-[#9F9F9F] text-2xl font-medium mt-2">
                        ${product.price.toFixed(2)}
                    </p>

                    {/* Rating & Reviews */}
                    <div className="flex items-center gap-4 mt-4 flex-wrap">
                        <div className="flex items-center gap-1.5 text-lg">
                            {renderStars(product.rating)}
                        </div>
                        <span className="w-[1px] h-6 bg-[#9F9F9F]" />
                        <p className="text-[#9F9F9F] text-sm">
                            {reviews.length} Customer Review{reviews.length === 1 ? "" : "s"}
                        </p>
                    </div>

                    {/* Short Description */}
                    <p className="text-black text-sm leading-relaxed mt-5 max-w-[460px]">
                        {product.description}
                    </p>

                    {/* Size Selector */}
                    <div className="mt-6">
                        <p className="text-[#9F9F9F] text-sm mb-3">Size</p>
                        <div className="flex items-center gap-3">
                            {sizes.map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-8 h-8 rounded-[5px] text-xs font-medium transition-colors cursor-pointer ${selectedSize === size
                                        ? "bg-primary text-white"
                                        : "bg-[#F9F1E7] text-black hover:bg-cream"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Color Selector */}
                    <div className="mt-5">
                        <p className="text-[#9F9F9F] text-sm mb-3">Color</p>
                        <div className="flex items-center gap-3">
                            {colors.map((color) => (
                                <button
                                    key={color.hex}
                                    onClick={() => setSelectedColor(color.hex)}
                                    aria-label={color.name}
                                    className={`w-8 h-8 rounded-full transition-all cursor-pointer ${selectedColor === color.hex
                                        ? "ring-2 ring-offset-2 ring-primary"
                                        : ""
                                        }`}
                                    style={{ backgroundColor: color.hex }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Quantity + Buttons */}
                    <div className="flex flex-wrap items-center gap-4 mt-8">
                        <div className="flex items-center border border-[#9F9F9F] rounded-[10px] h-14">
                            <button
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                className="px-4 text-lg hover:text-primary cursor-pointer"
                            >
                                -
                            </button>
                            <span className="px-3 font-medium text-base min-w-[28px] text-center">
                                {quantity}
                            </span>
                            <button
                                onClick={() => setQuantity((q) => q + 1)}
                                className="px-4 text-lg hover:text-primary cursor-pointer"
                            >
                                +
                            </button>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            className="h-14 px-9 border border-black rounded-[15px] text-black text-base sm:text-lg hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer"
                        >
                            Add To Cart
                        </button>

                        <Link
                            to="/comparison"
                            className="h-14 px-8 border border-black rounded-[15px] text-black text-base sm:text-lg hover:bg-surface transition-colors flex items-center justify-center"
                        >
                            + Compare
                        </Link>
                    </div>

                    {addedMsg && (
                        <p className="text-badge-new text-sm font-medium mt-3">
                            Added {quantity} × {product.title} to cart!
                        </p>
                    )}

                    {/* Meta Info */}
                    <div className="border-t border-[#D9D9D9] mt-12 pt-8 space-y-3 text-sm sm:text-base text-[#9F9F9F]">
                        <p className="grid grid-cols-[100px_16px_1fr]">
                            <span>SKU</span>
                            <span>:</span>
                            <span>{product.sku || `FN-${product.id}`}</span>
                        </p>
                        <p className="grid grid-cols-[100px_16px_1fr] capitalize">
                            <span>Category</span>
                            <span>:</span>
                            <span>{product.category}</span>
                        </p>
                        <p className="grid grid-cols-[100px_16px_1fr] capitalize">
                            <span>Tags</span>
                            <span>:</span>
                            <span>{product.tags?.join(", ") || product.category}</span>
                        </p>
                        <div className="grid grid-cols-[100px_16px_1fr] items-center">
                            <span>Share</span>
                            <span>:</span>
                            <div className="flex items-center gap-4 text-black text-lg">
                                <FaFacebook className="cursor-pointer hover:text-primary" />
                                <FaLinkedin className="cursor-pointer hover:text-primary" />
                                <FaTwitter className="cursor-pointer hover:text-primary" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Description / Additional Info / Reviews Tabs */}
            <section className="border-t border-b border-[#D9D9D9] py-12 md:py-16">
                <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Tab Headers */}
                    <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 mb-9 text-lg sm:text-2xl">
                        <button
                            onClick={() => setActiveTab("description")}
                            className={`cursor-pointer transition-colors ${activeTab === "description"
                                ? "text-black font-medium"
                                : "text-[#9F9F9F] hover:text-black"
                                }`}
                        >
                            Description
                        </button>
                        <button
                            onClick={() => setActiveTab("additional")}
                            className={`cursor-pointer transition-colors ${activeTab === "additional"
                                ? "text-black font-medium"
                                : "text-[#9F9F9F] hover:text-black"
                                }`}
                        >
                            Additional Information
                        </button>
                        <button
                            onClick={() => setActiveTab("reviews")}
                            className={`cursor-pointer transition-colors ${activeTab === "reviews"
                                ? "text-black font-medium"
                                : "text-[#9F9F9F] hover:text-black"
                                }`}
                        >
                            Reviews [{reviews.length}]
                        </button>
                    </div>

                    {/* Tab Content */}
                    {activeTab === "description" && (
                        <div>
                            <div className="max-w-[1026px] mx-auto text-[#9F9F9F] text-sm sm:text-base leading-relaxed space-y-5 text-justify">
                                <p>{product.description}</p>
                                <p>
                                    Crafted with durable materials and balanced proportions,{" "}
                                    {product.title} blends everyday comfort with modern styling.
                                    Backed by {product.warrantyInformation || "standard warranty"}{" "}
                                    and {product.shippingInformation || "fast delivery"}.
                                </p>
                            </div>

                            {/* 2 Side-by-Side Images */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mt-9">
                                <div className="bg-[#F9F1E7] rounded-[10px] h-[280px] sm:h-[348px] flex items-center justify-center p-6 overflow-hidden">
                                    <img
                                        src={gallery[0]}
                                        alt={product.title}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                                <div className="bg-[#F9F1E7] rounded-[10px] h-[280px] sm:h-[348px] flex items-center justify-center p-6 overflow-hidden">
                                    <img
                                        src={gallery[1] || gallery[0]}
                                        alt={product.title}
                                        className="w-full h-full object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "additional" && (
                        <div className="max-w-[680px] mx-auto border border-[#D9D9D9] rounded-[10px] divide-y divide-[#D9D9D9] text-sm sm:text-base">
                            <div className="flex justify-between p-4">
                                <span className="text-[#9F9F9F]">Brand</span>
                                <span className="text-black font-medium">
                                    {product.brand || "Furniro"}
                                </span>
                            </div>
                            <div className="flex justify-between p-4">
                                <span className="text-[#9F9F9F]">Stock</span>
                                <span className="text-black font-medium">
                                    {product.stock} units available
                                </span>
                            </div>
                            <div className="flex justify-between p-4">
                                <span className="text-[#9F9F9F]">Weight</span>
                                <span className="text-black font-medium">
                                    {product.weight} kg
                                </span>
                            </div>
                            {product.dimensions && (
                                <div className="flex justify-between p-4">
                                    <span className="text-[#9F9F9F]">Dimensions</span>
                                    <span className="text-black font-medium">
                                        {product.dimensions.width} × {product.dimensions.height} ×{" "}
                                        {product.dimensions.depth} cm
                                    </span>
                                </div>
                            )}
                            <div className="flex justify-between p-4">
                                <span className="text-[#9F9F9F]">Warranty</span>
                                <span className="text-black font-medium">
                                    {product.warrantyInformation || "2 Years Warranty"}
                                </span>
                            </div>
                            <div className="flex justify-between p-4">
                                <span className="text-[#9F9F9F]">Shipping</span>
                                <span className="text-black font-medium">
                                    {product.shippingInformation || "Ships in 3–5 business days"}
                                </span>
                            </div>
                        </div>
                    )}

                    {activeTab === "reviews" && (
                        <div className="max-w-[820px] mx-auto space-y-5">
                            {reviews.length === 0 ? (
                                <p className="text-center text-[#9F9F9F]">No reviews yet.</p>
                            ) : (
                                reviews.map((rev, index) => (
                                    <div
                                        key={index}
                                        className="bg-surface rounded-[10px] p-5 sm:p-6"
                                    >
                                        <div className="flex items-center justify-between flex-wrap gap-2">
                                            <h4 className="text-black font-semibold">
                                                {rev.reviewerName}
                                            </h4>
                                            <div className="flex items-center gap-1 text-sm">
                                                {renderStars(rev.rating)}
                                            </div>
                                        </div>
                                        <p className="text-[#616161] text-sm mt-2">{rev.comment}</p>
                                        <p className="text-[#9F9F9F] text-xs mt-2">
                                            {new Date(rev.date).toLocaleDateString()}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* Related Products */}
            <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
                <h2 className="text-black font-medium text-2xl sm:text-[36px] text-center mb-8">
                    Related Products
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {relatedProducts.map((item) => (
                        <ProductCard key={item.id} product={item} />
                    ))}
                </div>

                <div className="text-center mt-10">
                    <Link
                        to="/shop"
                        className="inline-block border border-primary text-primary hover:bg-primary hover:text-white font-semibold px-16 py-3 transition-colors"
                    >
                        Show More
                    </Link>
                </div>
            </section>
        </main>
    );
}

export default ProductDetails;