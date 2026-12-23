import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaStarHalfAlt, FaRegStar, FaTimes } from "react-icons/fa";
import PageBanner from "../components/PageBanner";
import FeaturesBar from "../components/FeaturesBar";
import { useCart } from "../context/CartContext";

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

const comparisonGroups = [
    {
        heading: "General",
        rows: [
            { label: "Brand", getValue: (p) => p.brand || "Furniro" },
            { label: "Model / SKU", getValue: (p) => p.sku || `FN-${p.id}` },
            { label: "Category", getValue: (p) => p.category },
            { label: "Availability", getValue: (p) => p.availabilityStatus || "In Stock" },
            { label: "Stock", getValue: (p) => `${p.stock} units` },
        ],
    },
    {
        heading: "Product",
        rows: [
            { label: "Rating", getValue: (p) => `${p.rating} / 5` },
            { label: "Discount", getValue: (p) => `${Math.round(p.discountPercentage || 0)}%` },
            {
                label: "Minimum Order",
                getValue: (p) => `${p.minimumOrderQuantity || 1} unit`,
            },
            {
                label: "Return Policy",
                getValue: (p) => p.returnPolicy || "30 days return policy",
            },
        ],
    },
    {
        heading: "Dimensions",
        rows: [
            {
                label: "Width",
                getValue: (p) => (p.dimensions ? `${p.dimensions.width} cm` : "N/A"),
            },
            {
                label: "Height",
                getValue: (p) => (p.dimensions ? `${p.dimensions.height} cm` : "N/A"),
            },
            {
                label: "Depth",
                getValue: (p) => (p.dimensions ? `${p.dimensions.depth} cm` : "N/A"),
            },
            { label: "Weight", getValue: (p) => (p.weight ? `${p.weight} kg` : "N/A") },
        ],
    },
    {
        heading: "Warranty",
        rows: [
            {
                label: "Warranty Summary",
                getValue: (p) => p.warrantyInformation || "1 Year Manufacturing Warranty",
            },
            {
                label: "Shipping Info",
                getValue: (p) => p.shippingInformation || "Ships in 3–5 business days",
            },
        ],
    },
];

function Comparison() {
    const { addToCart } = useCart();

    const [allProducts, setAllProducts] = useState([]);
    const [compared, setCompared] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProducts() {
            try {
                setLoading(true);
                const [furnitureRes, decorRes] = await Promise.all([
                    fetch("https://dummyjson.com/products/category/furniture"),
                    fetch("https://dummyjson.com/products/category/home-decoration"),
                ]);

                if (!furnitureRes.ok || !decorRes.ok) {
                    throw new Error("Failed to load products for comparison");
                }

                const [furnitureData, decorData] = await Promise.all([
                    furnitureRes.json(),
                    decorRes.json(),
                ]);

                const combined = [...furnitureData.products, ...decorData.products];
                setAllProducts(combined);
                // Pre-select first 2 products like the Figma design
                setCompared(combined.slice(0, 2));
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    const handleSelectProduct = (e) => {
        const selectedId = Number(e.target.value);
        if (!selectedId) return;

        const product = allProducts.find((item) => item.id === selectedId);
        if (!product) return;

        // Prevent duplicates & cap at 3 compared items
        if (compared.some((item) => item.id === selectedId)) return;
        if (compared.length >= 3) {
            setCompared([...compared.slice(0, 2), product]);
        } else {
            setCompared([...compared, product]);
        }
        e.target.value = "";
    };

    const handleRemove = (id) => {
        setCompared((prev) => prev.filter((item) => item.id !== id));
    };

    const availableOptions = allProducts.filter(
        (item) => !compared.some((c) => c.id === item.id)
    );

    return (
        <main>
            <PageBanner title="Product Comparison" />

            <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                {loading && (
                    <p className="text-center text-muted py-16">Loading products...</p>
                )}
                {error && <p className="text-center text-badge-sale py-16">{error}</p>}

                {!loading && !error && (
                    <div className="overflow-x-auto">
                        <div className="min-w-[780px]">
                            {/* Top Product Cards + Add A Product Dropdown */}
                            <div className="grid grid-cols-4 gap-6 items-start pb-12 border-b border-[#E8E8E8]">
                                {/* Column 1: Go to Shop */}
                                <div className="pr-4 pt-2">
                                    <h2 className="text-black font-medium text-2xl sm:text-[28px] leading-snug">
                                        Go to Product page for more Products
                                    </h2>
                                    <Link
                                        to="/shop"
                                        className="inline-block text-[#727272] font-medium text-lg border-b border-[#727272] pb-0.5 mt-5 hover:text-primary hover:border-primary transition-colors"
                                    >
                                        View More
                                    </Link>
                                </div>

                                {/* Selected Product Cards */}
                                {compared.map((item) => (
                                    <div key={item.id} className="relative">
                                        <button
                                            onClick={() => handleRemove(item.id)}
                                            aria-label={`Remove ${item.title}`}
                                            className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white shadow text-dark hover:text-badge-sale flex items-center justify-center text-xs cursor-pointer"
                                        >
                                            <FaTimes />
                                        </button>

                                        <Link to={`/product/${item.id}`}>
                                            <div className="bg-[#F9F1E7] rounded-[10px] h-[177px] flex items-center justify-center p-3 overflow-hidden">
                                                <img
                                                    src={item.thumbnail}
                                                    alt={item.title}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>
                                            <h3 className="text-black font-medium text-xl mt-4 truncate hover:text-primary transition-colors">
                                                {item.title}
                                            </h3>
                                        </Link>

                                        <p className="text-black font-medium text-base mt-1">
                                            ${item.price.toFixed(2)}
                                        </p>

                                        <div className="flex items-center gap-2 mt-1.5 text-sm">
                                            <span className="font-medium text-black">
                                                {item.rating.toFixed(1)}
                                            </span>
                                            <div className="flex items-center gap-0.5 text-xs">
                                                {renderStars(item.rating)}
                                            </div>
                                            <span className="w-[1px] h-4 bg-[#9F9F9F]" />
                                            <span className="text-[#9F9F9F] text-xs">
                                                {item.reviews?.length || 0} Review
                                            </span>
                                        </div>
                                    </div>
                                ))}

                                {/* Add A Product Column (shown when < 3 selected) */}
                                {compared.length < 3 && (
                                    <div className="pt-4">
                                        <h3 className="text-black font-semibold text-xl mb-3">
                                            Add A Product
                                        </h3>
                                        <select
                                            defaultValue=""
                                            onChange={handleSelectProduct}
                                            className="w-full bg-primary text-white font-semibold text-sm rounded-[6px] px-4 py-3 cursor-pointer focus:outline-none hover:bg-primary-dark transition-colors"
                                        >
                                            <option value="" disabled className="bg-white text-black">
                                                Choose a Product
                                            </option>
                                            {availableOptions.map((prod) => (
                                                <option
                                                    key={prod.id}
                                                    value={prod.id}
                                                    className="bg-white text-black"
                                                >
                                                    {prod.title}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                            </div>

                            {/* Comparison Spec Table */}
                            {compared.length === 0 ? (
                                <p className="text-center text-muted py-16">
                                    Select a product from the dropdown above to compare.
                                </p>
                            ) : (
                                <div className="divide-y divide-[#E8E8E8]">
                                    {comparisonGroups.map((group) => (
                                        <div key={group.heading} className="py-8">
                                            {/* Section Heading */}
                                            <div className="grid grid-cols-4">
                                                <h3 className="text-black font-medium text-2xl pb-4 border-r border-[#E8E8E8] pr-4">
                                                    {group.heading}
                                                </h3>
                                                {compared.map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="border-r border-[#E8E8E8] last:border-r-0"
                                                    />
                                                ))}
                                            </div>

                                            {/* Spec Rows */}
                                            {group.rows.map((row) => (
                                                <div key={row.label} className="grid grid-cols-4">
                                                    <p className="text-black text-base py-3 pr-4 border-r border-[#E8E8E8]">
                                                        {row.label}
                                                    </p>
                                                    {compared.map((item) => (
                                                        <p
                                                            key={item.id}
                                                            className="text-black text-base py-3 px-5 border-r border-[#E8E8E8] last:border-r-0 capitalize"
                                                        >
                                                            {row.getValue(item)}
                                                        </p>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    ))}

                                    {/* Bottom Add To Cart Row */}
                                    <div className="grid grid-cols-4 pt-8">
                                        <div className="border-r border-[#E8E8E8]" />
                                        {compared.map((item) => (
                                            <div
                                                key={item.id}
                                                className="px-5 border-r border-[#E8E8E8] last:border-r-0"
                                            >
                                                <button
                                                    onClick={() => addToCart(item, 1)}
                                                    className="bg-primary hover:bg-primary-dark text-white font-medium text-base px-8 py-3 transition-colors cursor-pointer"
                                                >
                                                    Add To Cart
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </section>

            <FeaturesBar />
        </main>
    );
}

export default Comparison;