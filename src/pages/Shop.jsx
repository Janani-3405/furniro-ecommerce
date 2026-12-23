import { useEffect, useState } from "react";
import { FaSlidersH, FaThLarge, FaList } from "react-icons/fa";
import PageBanner from "../components/PageBanner";
import ProductCard from "../components/ProductCard";
import FeaturesBar from "../components/FeaturesBar";

const categories = [
    { key: "all", label: "All" },
    { key: "furniture", label: "Furniture" },
    { key: "home-decoration", label: "Home Decoration" },
    { key: "kitchen-accessories", label: "Kitchen Accessories" },
];

function Shop() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Interactive toolbar states
    const [showFilters, setShowFilters] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [viewMode, setViewMode] = useState("grid");
    const [itemsPerPage, setItemsPerPage] = useState(8);
    const [sortBy, setSortBy] = useState("default");
    const [currentPage, setCurrentPage] = useState(1);

    // Fetch products from DummyJSON API
    useEffect(() => {
        async function fetchShopProducts() {
            try {
                setLoading(true);
                const [furnitureRes, decorRes, kitchenRes] = await Promise.all([
                    fetch("https://dummyjson.com/products/category/furniture"),
                    fetch("https://dummyjson.com/products/category/home-decoration"),
                    fetch(
                        "https://dummyjson.com/products/category/kitchen-accessories?limit=14"
                    ),
                ]);

                if (!furnitureRes.ok || !decorRes.ok || !kitchenRes.ok) {
                    throw new Error("Failed to load shop products");
                }

                const [furnitureData, decorData, kitchenData] = await Promise.all([
                    furnitureRes.json(),
                    decorRes.json(),
                    kitchenRes.json(),
                ]);

                setProducts([
                    ...furnitureData.products,
                    ...decorData.products,
                    ...kitchenData.products,
                ]);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchShopProducts();
    }, []);

    // 1. Filter by category
    const filteredProducts =
        selectedCategory === "all"
            ? products
            : products.filter((item) => item.category === selectedCategory);

    // 2. Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "name-asc") return a.title.localeCompare(b.title);
        return 0;
    });

    // 3. Pagination math
    const totalResults = sortedProducts.length;
    const totalPages = Math.ceil(totalResults / itemsPerPage) || 1;
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, totalResults);
    const paginatedProducts = sortedProducts.slice(startIndex, endIndex);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 300, behavior: "smooth" });
    };

    return (
        <main>
            {/* Top Shop Banner */}
            <PageBanner title="Shop" />

            {/* Toolbar / Filter Bar */}
            <section className="w-full bg-[#F9F1E7]">
                <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col lg:flex-row items-center justify-between gap-4">
                    {/* Left: Filter, View Icons & Results Count */}
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-5">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`flex items-center gap-2 text-base sm:text-lg font-medium cursor-pointer transition-colors ${showFilters ? "text-primary" : "text-black hover:text-primary"
                                }`}
                        >
                            <FaSlidersH /> Filter
                        </button>

                        <button
                            onClick={() => setViewMode("grid")}
                            aria-label="Grid View"
                            className={`text-xl cursor-pointer transition-colors ${viewMode === "grid"
                                    ? "text-primary"
                                    : "text-black hover:text-primary"
                                }`}
                        >
                            <FaThLarge />
                        </button>

                        <button
                            onClick={() => setViewMode("list")}
                            aria-label="List View"
                            className={`text-xl cursor-pointer transition-colors ${viewMode === "list"
                                    ? "text-primary"
                                    : "text-black hover:text-primary"
                                }`}
                        >
                            <FaList />
                        </button>

                        <span className="hidden sm:inline-block w-[2px] h-8 bg-[#9F9F9F]" />

                        <p className="text-black text-sm sm:text-base">
                            {totalResults > 0
                                ? `Showing ${startIndex + 1}–${endIndex} of ${totalResults} results`
                                : "Showing 0 results"}
                        </p>
                    </div>

                    {/* Right: Show & Sort By */}
                    <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
                        <div className="flex items-center gap-3">
                            <label htmlFor="showCount" className="text-black text-base sm:text-lg">
                                Show
                            </label>
                            <select
                                id="showCount"
                                value={itemsPerPage}
                                onChange={(e) => {
                                    setItemsPerPage(Number(e.target.value));
                                    setCurrentPage(1);
                                }}
                                className="bg-white text-muted px-4 py-2.5 text-base focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                            >
                                <option value={8}>8</option>
                                <option value={12}>12</option>
                                <option value={16}>16</option>
                            </select>
                        </div>

                        <div className="flex items-center gap-3">
                            <label htmlFor="sortBy" className="text-black text-base sm:text-lg">
                                Sort by
                            </label>
                            <select
                                id="sortBy"
                                value={sortBy}
                                onChange={(e) => {
                                    setSortBy(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="bg-white text-muted px-4 py-2.5 text-base focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                            >
                                <option value="default">Default</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                                <option value="name-asc">Name: A to Z</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Expandable Category Filter Pills */}
                {showFilters && (
                    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-5 flex flex-wrap gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat.key}
                                onClick={() => {
                                    setSelectedCategory(cat.key);
                                    setCurrentPage(1);
                                }}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${selectedCategory === cat.key
                                        ? "bg-primary text-white"
                                        : "bg-white text-dark hover:bg-cream"
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>
                )}
            </section>

            {/* Products Listing */}
            <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                {loading && (
                    <p className="text-center text-muted py-16">Loading products...</p>
                )}
                {error && (
                    <p className="text-center text-badge-sale py-16">{error}</p>
                )}

                {!loading && !error && (
                    <>
                        {/* Grid View (reuses ProductCard!) */}
                        {viewMode === "grid" ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                                {paginatedProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            /* List View */
                            <div className="space-y-6">
                                {paginatedProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="flex flex-col sm:flex-row bg-surface overflow-hidden"
                                    >
                                        <img
                                            src={product.thumbnail}
                                            alt={product.title}
                                            className="w-full sm:w-60 h-56 sm:h-auto object-cover bg-white shrink-0"
                                        />
                                        <div className="p-6 flex flex-col justify-center">
                                            <h3 className="text-dark font-semibold text-2xl">
                                                {product.title}
                                            </h3>
                                            <p className="text-muted text-sm capitalize mt-1">
                                                {product.brand || product.category}
                                            </p>
                                            <p className="text-[#616161] text-sm mt-3 line-clamp-2">
                                                {product.description}
                                            </p>
                                            <div className="flex items-center gap-6 mt-5 flex-wrap">
                                                <span className="text-dark font-semibold text-xl">
                                                    ${product.price.toFixed(2)}
                                                </span>
                                                <button className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-2.5 text-sm transition-colors cursor-pointer">
                                                    Add to cart
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Pagination Buttons */}
                        {totalPages > 1 && (
                            <div className="flex items-center justify-center gap-4 sm:gap-7 mt-14 flex-wrap">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                                    (page) => (
                                        <button
                                            key={page}
                                            onClick={() => handlePageChange(page)}
                                            className={`w-12 h-12 sm:w-[60px] sm:h-[60px] rounded-[10px] text-lg sm:text-xl font-medium transition-colors cursor-pointer ${currentPage === page
                                                    ? "bg-primary text-white"
                                                    : "bg-[#F9F1E7] text-black hover:bg-primary hover:text-white"
                                                }`}
                                        >
                                            {page}
                                        </button>
                                    )
                                )}

                                {currentPage < totalPages && (
                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        className="h-12 sm:h-[60px] px-6 sm:px-7 rounded-[10px] bg-[#F9F1E7] text-black text-lg sm:text-xl font-light hover:bg-primary hover:text-white transition-colors cursor-pointer"
                                    >
                                        Next
                                    </button>
                                )}
                            </div>
                        )}
                    </>
                )}
            </section>

            {/* Bottom Trust Features Bar */}
            <FeaturesBar />
        </main>
    );
}

export default Shop;