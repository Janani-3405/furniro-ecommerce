import { Link } from "react-router-dom";
import { FaTimes, FaTimesCircle } from "react-icons/fa";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function WishlistSidebar() {
    const {
        wishlistItems,
        isWishlistOpen,
        setIsWishlistOpen,
        removeFromWishlist,
    } = useWishlist();
    const { addToCart } = useCart();

    if (!isWishlistOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Dark Backdrop */}
            <div
                onClick={() => setIsWishlistOpen(false)}
                className="absolute inset-0 bg-black/30"
            />

            {/* Panel */}
            <aside className="relative z-10 w-full max-w-[417px] h-full sm:h-auto sm:max-h-[700px] bg-white shadow-2xl flex flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between pb-5 border-b border-[#D9D9D9]">
                    <h2 className="text-black font-semibold text-2xl">Wishlist</h2>
                    <button
                        onClick={() => setIsWishlistOpen(false)}
                        aria-label="Close Wishlist"
                        className="text-[#9F9F9F] hover:text-black text-xl cursor-pointer"
                    >
                        <FaTimes />
                    </button>
                </div>

                <div className="mt-6 space-y-5 overflow-y-auto max-h-[520px] pr-1">
                    {wishlistItems.length === 0 ? (
                        <p className="text-muted text-center py-12">
                            No liked products yet.
                        </p>
                    ) : (
                        wishlistItems.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4"
                            >
                                <div className="flex items-center gap-4 min-w-0">
                                    <Link
                                        to={`/product/${item.id}`}
                                        onClick={() => setIsWishlistOpen(false)}
                                        className="w-20 h-20 rounded-[10px] bg-[#F9F1E7] overflow-hidden shrink-0 flex items-center justify-center p-1"
                                    >
                                        <img
                                            src={item.thumbnail}
                                            alt={item.title}
                                            className="w-full h-full object-contain"
                                        />
                                    </Link>
                                    <div className="min-w-0">
                                        <Link
                                            to={`/product/${item.id}`}
                                            onClick={() => setIsWishlistOpen(false)}
                                            className="text-black text-base font-medium truncate block hover:text-primary"
                                        >
                                            {item.title}
                                        </Link>
                                        <p className="text-primary text-sm font-medium mt-0.5">
                                            ${item.price.toFixed(2)}
                                        </p>
                                        <button
                                            onClick={() => {
                                                addToCart(item, 1);
                                                setIsWishlistOpen(false);
                                            }}
                                            className="text-xs font-medium text-dark underline hover:text-primary mt-1 cursor-pointer"
                                        >
                                            Move to Cart
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={() => removeFromWishlist(item.id)}
                                    aria-label={`Remove ${item.title}`}
                                    className="text-[#9F9F9F] hover:text-badge-sale text-xl shrink-0 cursor-pointer"
                                >
                                    <FaTimesCircle />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </aside>
        </div>
    );
}

export default WishlistSidebar;