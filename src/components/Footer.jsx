import { useState } from "react";
import { Link } from "react-router-dom";

const navLinks = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/shop" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
];
const helpLinks = ["Payment Options", "Returns", "Privacy Policies"];

function Footer() {
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail("");
    };

    return (
        <footer className="w-full border-t border-[#D9D9D9] bg-white pt-12 pb-9">
            <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Top 4 Columns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
                    {/* Brand & Address */}
                    <div className="lg:col-span-4">
                        <h2 className="text-black font-bold text-2xl mb-6 sm:mb-10">
                            Furniro.
                        </h2>
                        <p className="text-[#9F9F9F] text-base leading-relaxed max-w-[285px]">
                            400 University Drive Suite 200 Coral Gables,
                            <br />
                            FL 33134 USA
                        </p>
                    </div>

                    {/* Links */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[#9F9F9F] font-medium text-base mb-6 sm:mb-10">
                            Links
                        </h3>
                        <ul className="space-y-5 sm:space-y-7">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-black font-medium text-base hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Help */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[#9F9F9F] font-medium text-base mb-6 sm:mb-10">
                            Help
                        </h3>
                        <ul className="space-y-5 sm:space-y-7">
                            {helpLinks.map((link) => (
                                <li key={link}>
                                    <a
                                        href="#"
                                        className="text-black font-medium text-base hover:text-primary transition-colors"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-4">
                        <h3 className="text-[#9F9F9F] font-medium text-base mb-6 sm:mb-10">
                            Newsletter
                        </h3>
                        <form
                            onSubmit={handleSubscribe}
                            className="flex flex-wrap items-end gap-3"
                        >
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    setSubscribed(false);
                                }}
                                placeholder="Enter Your Email Address"
                                className="flex-1 min-w-[180px] border-b border-black pb-1.5 text-sm text-black placeholder:text-[#9F9F9F] focus:outline-none focus:border-primary"
                            />
                            <button
                                type="submit"
                                className="border-b border-black pb-1.5 text-sm font-medium text-black uppercase hover:text-primary hover:border-primary transition-colors cursor-pointer"
                            >
                                Subscribe
                            </button>
                        </form>

                        {subscribed && (
                            <p className="text-badge-new text-sm font-medium mt-3">
                                Subscribed successfully!
                            </p>
                        )}
                    </div>
                </div>

                {/* Bottom Copyright */}
                <div className="border-t border-[#D9D9D9] pt-8">
                    <p className="text-black text-base">
                        2023 furniro. All rights reserved
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;