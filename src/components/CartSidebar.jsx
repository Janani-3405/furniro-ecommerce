import { Link } from "react-router-dom";
import { FaTimesCircle, FaShoppingBag } from "react-icons/fa";
import { useCart } from "../context/CartContext";

function CartSidebar() {
    const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, subtotal } =
        useCart();

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            {/* Dark Backdrop */}
            <div
                onClick={() => setIsCartOpen(false)}
                className="absolute inset-0 bg-black/30"
            />

            {/* White Drawer Panel */}
            <aside className="relative z-10 w-full max-w-[417px] h-full sm:h-auto sm:max-h-[746px] bg-white shadow-2xl flex flex-col justify-between p-6 sm:p-7">
                {/* Top Header */}
                <div>
                    <div className="flex items-center justify-between pb-6 border-b border-[#D9D9D9]">
                        <h2 className="text-black font-semibold text-2xl">
                            Shopping Cart
                        </h2>
                        <button
                            onClick={() => setIsCartOpen(false)}
                            aria-label="Close Cart"
                            className="text-[#9F9F9F] hover:text-black text-xl cursor-pointer transition-colors"
                        >
                            <FaShoppingBag />
                        </button>
                    </div>

                    {/* Cart Items List */}
                    <div className="mt-7 space-y-5 max-h-[420px] overflow-y-auto pr-1">
                        {cartItems.length === 0 ? (
                            <p className="text-muted text-center py-12">
                                Your cart is empty.
                            </p>
                        ) : (
                            cartItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between gap-4"
                                >
                                    <div className="flex items-center gap-5 min-w-0">
                                        <div className="w-[90px] h-[90px] rounded-[10px] bg-[#F9F1E7] overflow-hidden shrink-0 flex items-center justify-center p-1">
                                            <img
                                                src={item.thumbnail}
                                                alt={item.title}
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="text-black font-normal text-base truncate">
                                                {item.title}
                                            </h3>
                                            <p className="text-sm mt-1 flex items-center gap-2">
                                                <span className="text-black font-light">
                                                    {item.quantity}
                                                </span>
                                                <span className="text-black text-xs">X</span>
                                                <span className="text-primary font-medium">
                                                    ${item.price.toFixed(2)}
                                                </span>
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        aria-label={`Remove ${item.title}`}
                                        className="text-[#9F9F9F] hover:text-badge-sale text-xl shrink-0 cursor-pointer transition-colors"
                                    >
                                        <FaTimesCircle />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Bottom Subtotal & Action Buttons */}
                <div className="mt-6">
                    <div className="flex items-center justify-between pb-6">
                        <span className="text-black text-base">Subtotal</span>
                        <span className="text-primary font-semibold text-base">
                            ${subtotal.toFixed(2)}
                        </span>
                    </div>

                    <div className="border-t border-[#D9D9D9] pt-6 flex flex-wrap items-center gap-3">
                        <Link
                            to="/cart"
                            onClick={() => setIsCartOpen(false)}
                            className="border border-black rounded-full px-7 py-2 text-xs text-black hover:bg-primary hover:text-white hover:border-primary transition-colors"
                        >
                            Cart
                        </Link>
                        <Link
                            to="/checkout"
                            onClick={() => setIsCartOpen(false)}
                            className="border border-black rounded-full px-7 py-2 text-xs text-black hover:bg-primary hover:text-white hover:border-primary transition-colors"
                        >
                            Checkout
                        </Link>
                        <Link
                            to="/comparison"
                            onClick={() => setIsCartOpen(false)}
                            className="border border-black rounded-full px-7 py-2 text-xs text-black hover:bg-primary hover:text-white hover:border-primary transition-colors"
                        >
                            Comparison
                        </Link>
                    </div>
                </div>
            </aside>
        </div>
    );
}

export default CartSidebar;