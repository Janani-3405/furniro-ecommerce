import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function ProductsSection() {
    const [products, setProducts] = useState([]);
    const [visibleCount, setVisibleCount] = useState(8);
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
                    throw new Error("Failed to load products");
                }

                const furnitureData = await furnitureRes.json();
                const decorData = await decorRes.json();

                setProducts([...furnitureData.products, ...decorData.products]);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    const visibleProducts = products.slice(0, visibleCount);
    const hasMore = visibleCount < products.length;

    return (
        <section className="max-w-[1236px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-20">
            {/* Section Heading */}
            <h2 className="text-dark font-bold text-2xl sm:text-[40px] text-center mb-8">
                Our Products
            </h2>

            {/* Loading / Error States */}
            {loading && (
                <p className="text-center text-muted py-12">Loading products...</p>
            )}
            {error && (
                <p className="text-center text-badge-sale py-12">{error}</p>
            )}

            {/* Product Grid */}
            {!loading && !error && (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {visibleProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {/* Show More / Show Less Button */}
                    {products.length > 8 && (
                        <div className="text-center mt-8 md:mt-10">
                            <button
                                onClick={() =>
                                    setVisibleCount(hasMore ? products.length : 8)
                                }
                                className="border border-primary text-primary hover:bg-primary hover:text-white font-semibold text-base px-16 sm:px-20 py-3 transition-colors cursor-pointer"
                            >
                                {hasMore ? "Show More" : "Show Less"}
                            </button>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}

export default ProductsSection;