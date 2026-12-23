import { Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import PageBanner from "../components/PageBanner";
import FeaturesBar from "../components/FeaturesBar";
import { useCart } from "../context/CartContext";

function Cart() {
    const { cartItems, updateQuantity, removeFromCart, subtotal } = useCart();

    return (
        <main>
            <PageBanner title="Cart" />

            <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
                {cartItems.length === 0 ? (
                    <div className="text-center py-16 bg-surface rounded-[10px] px-4">
                        <h2 className="text-dark font-semibold text-2xl mb-3">
                            Your cart is empty
                        </h2>
                        <p className="text-muted mb-7">
                            Browse our furniture collection and add items to your cart.
                        </p>
                        <Link
                            to="/shop"
                            className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-10 py-3 transition-colors"
                        >
                            Go to Shop
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left: Cart Items Table */}
                        <div className="lg:col-span-8 overflow-x-auto">
                            <table className="w-full min-w-[600px] text-left border-collapse">
                                <thead>
                                    <tr className="bg-[#F9F1E7] text-black font-medium text-base">
                                        <th className="py-4 pl-6 sm:pl-24">Product</th>
                                        <th className="py-4">Price</th>
                                        <th className="py-4">Quantity</th>
                                        <th className="py-4">Subtotal</th>
                                        <th className="py-4 pr-4"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cartItems.map((item) => (
                                        <tr key={item.id} className="align-middle">
                                            {/* Image + Name */}
                                            <td className="py-8 pr-4">
                                                <Link
                                                    to={`/product/${item.id}`}
                                                    className="flex items-center gap-5 group"
                                                >
                                                    <div className="w-[96px] h-[96px] rounded-[10px] bg-[#F9F1E7] flex items-center justify-center p-2 shrink-0 overflow-hidden">
                                                        <img
                                                            src={item.thumbnail}
                                                            alt={item.title}
                                                            className="w-full h-full object-contain"
                                                        />
                                                    </div>
                                                    <span className="text-[#9F9F9F] group-hover:text-primary transition-colors text-base max-w-[180px] truncate">
                                                        {item.title}
                                                    </span>
                                                </Link>
                                            </td>

                                            {/* Unit Price */}
                                            <td className="py-8 pr-4 text-[#9F9F9F] text-base">
                                                ${item.price.toFixed(2)}
                                            </td>

                                            {/* Quantity Input */}
                                            <td className="py-8 pr-4">
                                                <input
                                                    type="number"
                                                    min="1"
                                                    value={item.quantity}
                                                    onChange={(e) => {
                                                        const val = parseInt(e.target.value, 10);
                                                        if (val >= 1) updateQuantity(item.id, val);
                                                    }}
                                                    className="w-12 h-10 text-center border border-[#9F9F9F] rounded-[5px] text-black text-base focus:outline-none focus:border-primary"
                                                />
                                            </td>

                                            {/* Item Subtotal */}
                                            <td className="py-8 pr-4 text-black text-base font-medium">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </td>

                                            {/* Delete Icon */}
                                            <td className="py-8 pr-4 text-right">
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    aria-label={`Remove ${item.title}`}
                                                    className="text-primary hover:text-badge-sale text-lg cursor-pointer transition-colors"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Right: Cart Totals Card */}
                        <div className="lg:col-span-4 bg-[#F9F1E7] px-8 sm:px-14 pt-6 pb-16 text-center">
                            <h2 className="text-black font-semibold text-2xl sm:text-[32px] mb-10 sm:mb-14">
                                Cart Totals
                            </h2>

                            <div className="flex items-center justify-between gap-4 mb-7 text-base">
                                <span className="text-black font-medium">Subtotal</span>
                                <span className="text-[#9F9F9F]">${subtotal.toFixed(2)}</span>
                            </div>

                            <div className="flex items-center justify-between gap-4 mb-10 text-base">
                                <span className="text-black font-medium">Total</span>
                                <span className="text-primary font-medium text-xl">
                                    ${subtotal.toFixed(2)}
                                </span>
                            </div>

                            <Link
                                to="/checkout"
                                className="inline-block border border-black rounded-[15px] px-14 py-3.5 text-black text-lg hover:bg-primary hover:text-white hover:border-primary transition-colors"
                            >
                                Check Out
                            </Link>
                        </div>
                    </div>
                )}
            </section>

            <FeaturesBar />
        </main>
    );
}

export default Cart;