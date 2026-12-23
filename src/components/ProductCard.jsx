import { useState } from "react";
import { Link } from "react-router-dom";
import {
    FaShareAlt,
    FaExchangeAlt,
    FaHeart,
    FaRegHeart,
} from "react-icons/fa";
import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product }) {
    const { toggleWishlist, isWishlisted } = useWishlist();
    const [copied, setCopied] = useState(false);

    const liked = isWishlisted(product.id);
    const discount = Math.round(product.discountPercentage || 0);
    const originalPrice =
        discount > 0 ? product.price / (1 - product.discountPercentage / 100) : null;
    const isNew = discount < 10;

    const handleShare = () => {
        const url = `${window.location.origin}/product/${product.id}`;
        if (navigator.clipboard) {
            navigator.clipboard.writeText(url);
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="group relative bg-surface overflow-hidden">
            {/* Product Image */}
            <div className="relative h-[280px] sm:h-[301px] w-full overflow-hidden bg-white">
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-cover"
                />

                {/* Sale / New Badge */}
                <span
                    className={`absolute top-5 right-5 w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-medium ${isNew ? "bg-badge-new" : "bg-badge-sale"
                        }`}
                >
                    {isNew ? "New" : `-${discount}%`}
                </span>
            </div>

            {/* Product Info */}
            <div className="p-4 pb-6">
                <h3 className="text-dark font-semibold text-xl truncate">
                    {product.title}
                </h3>
                <p className="text-muted font-medium text-sm mt-1 capitalize truncate">
                    {product.brand || product.category}
                </p>

                <div className="flex items-center gap-3 mt-2 flex-wrap">
                    <span className="text-dark font-semibold text-lg">
                        ${product.price.toFixed(2)}
                    </span>
                    {originalPrice && !isNew && (
                        <span className="text-[#B0B0B0] line-through text-sm">
                            ${originalPrice.toFixed(2)}
                        </span>
                    )}
                </div>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-dark/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center px-4">
                <Link
                    to={`/product/${product.id}`}
                    className="bg-white text-primary font-semibold text-base px-10 py-3 hover:bg-cream transition-colors text-center"
                >
                    View Product
                </Link>

                <div className="flex items-center justify-center gap-4 mt-6 text-white text-sm font-semibold">
                    <button
                        onClick={handleShare}
                        className="flex items-center gap-1 hover:text-cream cursor-pointer"
                    >
                        <FaShareAlt /> {copied ? "Copied!" : "Share"}
                    </button>
                    <Link
                        to="/comparison"
                        className="flex items-center gap-1 hover:text-cream"
                    >
                        <FaExchangeAlt /> Compare
                    </Link>
                    <button
                        onClick={() => toggleWishlist(product)}
                        className="flex items-center gap-1 hover:text-cream cursor-pointer"
                    >
                        {liked ? <FaHeart className="text-badge-sale" /> : <FaRegHeart />}
                        Like
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;