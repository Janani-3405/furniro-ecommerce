import { useState } from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import PageBanner from "../components/PageBanner";
import FeaturesBar from "../components/FeaturesBar";
import { useCart } from "../context/CartContext";

const countries = ["India", "Sri Lanka", "United States", "United Kingdom"];
const provinces = [
    "Tamil Nadu",
    "Western Province",
    "Karnataka",
    "Kerala",
    "California",
];

function Checkout() {
    const { cartItems, subtotal, clearCart } = useCart();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        company: "",
        country: countries[0],
        street: "",
        city: "",
        province: provinces[0],
        zip: "",
        phone: "",
        email: "",
        notes: "",
    });

    const [paymentMethod, setPaymentMethod] = useState("bank");
    const [orderPlaced, setOrderPlaced] = useState(null);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (cartItems.length === 0) return;

        const orderId = `FN-${Math.floor(100000 + Math.random() * 900000)}`;
        setOrderPlaced({
            orderId,
            name: `${formData.firstName} ${formData.lastName}`.trim(),
            email: formData.email,
            total: subtotal,
            payment:
                paymentMethod === "bank" ? "Direct Bank Transfer" : "Cash On Delivery",
        });
        clearCart();
        window.scrollTo({ top: 200, behavior: "smooth" });
    };

    const inputStyle =
        "w-full h-[56px] sm:h-[64px] border border-[#9F9F9F] rounded-[10px] px-5 text-black focus:outline-none focus:border-primary";
    const labelStyle = "block text-black font-medium text-base mb-3";

    return (
        <main>
            <PageBanner title="Checkout" />

            <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
                {orderPlaced ? (
                    /* Order Confirmation State */
                    <div className="max-w-[600px] mx-auto text-center bg-cream-light border border-[#E8E0D5] rounded-[10px] p-10 sm:p-14">
                        <FaCheckCircle className="text-badge-new text-5xl mx-auto mb-5" />
                        <h2 className="text-black font-semibold text-2xl sm:text-3xl mb-3">
                            Order Placed Successfully!
                        </h2>
                        <p className="text-[#616161] mb-6">
                            Thank you, <span className="font-medium">{orderPlaced.name}</span>.
                            Your order confirmation has been sent to{" "}
                            <span className="font-medium">{orderPlaced.email}</span>.
                        </p>
                        <div className="bg-white rounded-[10px] p-5 text-left space-y-2 text-sm sm:text-base mb-8">
                            <p className="flex justify-between">
                                <span className="text-[#9F9F9F]">Order ID</span>
                                <span className="font-medium text-black">
                                    {orderPlaced.orderId}
                                </span>
                            </p>
                            <p className="flex justify-between">
                                <span className="text-[#9F9F9F]">Payment</span>
                                <span className="font-medium text-black">
                                    {orderPlaced.payment}
                                </span>
                            </p>
                            <p className="flex justify-between border-t border-gray-100 pt-2">
                                <span className="text-[#9F9F9F]">Total Paid</span>
                                <span className="font-bold text-primary">
                                    ${orderPlaced.total.toFixed(2)}
                                </span>
                            </p>
                        </div>
                        <Link
                            to="/shop"
                            className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-10 py-3 transition-colors"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start"
                    >
                        {/* Left: Billing Details Form */}
                        <div>
                            <h2 className="text-black font-semibold text-3xl sm:text-[36px] mb-9">
                                Billing details
                            </h2>

                            <div className="space-y-6">
                                {/* First & Last Name */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="firstName" className={labelStyle}>
                                            First Name
                                        </label>
                                        <input
                                            id="firstName"
                                            name="firstName"
                                            type="text"
                                            required
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className={inputStyle}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="lastName" className={labelStyle}>
                                            Last Name
                                        </label>
                                        <input
                                            id="lastName"
                                            name="lastName"
                                            type="text"
                                            required
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className={inputStyle}
                                        />
                                    </div>
                                </div>

                                {/* Company */}
                                <div>
                                    <label htmlFor="company" className={labelStyle}>
                                        Company Name (Optional)
                                    </label>
                                    <input
                                        id="company"
                                        name="company"
                                        type="text"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                {/* Country */}
                                <div>
                                    <label htmlFor="country" className={labelStyle}>
                                        Country / Region
                                    </label>
                                    <select
                                        id="country"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                        className={`${inputStyle} bg-white cursor-pointer`}
                                    >
                                        {countries.map((c) => (
                                            <option key={c} value={c}>
                                                {c}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Street Address */}
                                <div>
                                    <label htmlFor="street" className={labelStyle}>
                                        Street address
                                    </label>
                                    <input
                                        id="street"
                                        name="street"
                                        type="text"
                                        required
                                        value={formData.street}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                {/* City */}
                                <div>
                                    <label htmlFor="city" className={labelStyle}>
                                        Town / City
                                    </label>
                                    <input
                                        id="city"
                                        name="city"
                                        type="text"
                                        required
                                        value={formData.city}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                {/* Province */}
                                <div>
                                    <label htmlFor="province" className={labelStyle}>
                                        Province
                                    </label>
                                    <select
                                        id="province"
                                        name="province"
                                        value={formData.province}
                                        onChange={handleChange}
                                        className={`${inputStyle} bg-white cursor-pointer`}
                                    >
                                        {provinces.map((p) => (
                                            <option key={p} value={p}>
                                                {p}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* ZIP */}
                                <div>
                                    <label htmlFor="zip" className={labelStyle}>
                                        ZIP code
                                    </label>
                                    <input
                                        id="zip"
                                        name="zip"
                                        type="text"
                                        required
                                        value={formData.zip}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                {/* Phone */}
                                <div>
                                    <label htmlFor="phone" className={labelStyle}>
                                        Phone
                                    </label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label htmlFor="email" className={labelStyle}>
                                        Email address
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={inputStyle}
                                    />
                                </div>

                                {/* Additional Information */}
                                <div className="pt-3">
                                    <input
                                        name="notes"
                                        type="text"
                                        placeholder="Additional information"
                                        value={formData.notes}
                                        onChange={handleChange}
                                        className={`${inputStyle} placeholder:text-[#9F9F9F]`}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Right: Order Summary & Payment */}
                        <div className="lg:pt-10">
                            {/* Header */}
                            <div className="flex items-center justify-between text-black font-medium text-2xl mb-5">
                                <span>Product</span>
                                <span>Subtotal</span>
                            </div>

                            {/* Cart Items */}
                            <div className="space-y-4 mb-5">
                                {cartItems.length === 0 ? (
                                    <p className="text-[#9F9F9F] text-sm">
                                        No items in cart.{" "}
                                        <Link to="/shop" className="text-primary underline">
                                            Browse Shop
                                        </Link>
                                    </p>
                                ) : (
                                    cartItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-center justify-between gap-4 text-base"
                                        >
                                            <span className="text-[#9F9F9F]">
                                                {item.title}{" "}
                                                <span className="text-black font-medium text-xs ml-1">
                                                    × {item.quantity}
                                                </span>
                                            </span>
                                            <span className="text-black font-light shrink-0">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Subtotal & Total */}
                            <div className="flex items-center justify-between text-base mb-4">
                                <span className="text-black">Subtotal</span>
                                <span className="text-black font-light">
                                    ${subtotal.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex items-center justify-between pb-8 border-b border-[#D9D9D9]">
                                <span className="text-black text-base">Total</span>
                                <span className="text-primary font-bold text-2xl">
                                    ${subtotal.toFixed(2)}
                                </span>
                            </div>

                            {/* Payment Methods */}
                            <div className="py-7 space-y-4">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="bank"
                                        checked={paymentMethod === "bank"}
                                        onChange={() => setPaymentMethod("bank")}
                                        className="accent-black w-4 h-4"
                                    />
                                    <span
                                        className={`text-base ${paymentMethod === "bank"
                                                ? "text-black font-medium"
                                                : "text-[#9F9F9F]"
                                            }`}
                                    >
                                        Direct Bank Transfer
                                    </span>
                                </label>

                                {paymentMethod === "bank" && (
                                    <p className="text-[#9F9F9F] text-sm font-light leading-relaxed pl-7">
                                        Make your payment directly into our bank account. Please use
                                        your Order ID as the payment reference. Your order will not
                                        be shipped until the funds have cleared in our account.
                                    </p>
                                )}

                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="cod"
                                        checked={paymentMethod === "cod"}
                                        onChange={() => setPaymentMethod("cod")}
                                        className="accent-black w-4 h-4"
                                    />
                                    <span
                                        className={`text-base ${paymentMethod === "cod"
                                                ? "text-black font-medium"
                                                : "text-[#9F9F9F]"
                                            }`}
                                    >
                                        Cash On Delivery
                                    </span>
                                </label>

                                {paymentMethod === "cod" && (
                                    <p className="text-[#9F9F9F] text-sm font-light leading-relaxed pl-7">
                                        Pay with cash when your furniture order arrives at your
                                        doorstep.
                                    </p>
                                )}
                            </div>

                            {/* Privacy Note */}
                            <p className="text-black text-sm font-light leading-relaxed mb-9">
                                Your personal data will be used to support your experience
                                throughout this website, to manage access to your account, and
                                for other purposes described in our{" "}
                                <span className="font-semibold">privacy policy.</span>
                            </p>

                            {/* Place Order Button */}
                            <div className="text-center">
                                <button
                                    type="submit"
                                    disabled={cartItems.length === 0}
                                    className="border border-black rounded-[15px] px-20 py-4 text-black text-xl hover:bg-primary hover:text-white hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                >
                                    Place order
                                </button>
                            </div>
                        </div>
                    </form>
                )}
            </section>

            <FeaturesBar />
        </main>
    );
}

export default Checkout;