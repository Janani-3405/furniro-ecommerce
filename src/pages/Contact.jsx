import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from "react-icons/fa";
import PageBanner from "../components/PageBanner";
import FeaturesBar from "../components/FeaturesBar";

const contactInfo = [
    {
        id: 1,
        icon: FaMapMarkerAlt,
        title: "Address",
        lines: ["236 5th SE Avenue, New York NY10000, United States"],
    },
    {
        id: 2,
        icon: FaPhoneAlt,
        title: "Phone",
        lines: ["Mobile: +(84) 546-6789", "Hotline: +(84) 456-6789"],
    },
    {
        id: 3,
        icon: FaClock,
        title: "Working Time",
        lines: [
            "Monday-Friday: 9:00 - 22:00",
            "Saturday-Sunday: 9:00 - 21:00",
        ],
    },
];

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        setSubmitted(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    const inputStyle =
        "w-full border border-[#9F9F9F] rounded-[10px] px-5 sm:px-6 py-4 text-black placeholder:text-[#9F9F9F] focus:outline-none focus:border-primary";

    return (
        <main>
            <PageBanner title="Contact" />

            <section className="max-w-[1058px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
                {/* Heading */}
                <div className="text-center max-w-[644px] mx-auto mb-14 md:mb-20">
                    <h2 className="text-black font-semibold text-3xl sm:text-[36px]">
                        Get In Touch With Us
                    </h2>
                    <p className="text-[#9F9F9F] text-sm sm:text-base mt-2 leading-relaxed">
                        For More Information About Our Product &amp; Services. Please Feel
                        Free To Drop Us An Email. Our Staff Always Be There To Help You Out.
                        Do Not Hesitate!
                    </p>
                </div>

                {/* 2-Column Content */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Left: Info Cards rendered with .map() */}
                    <div className="md:col-span-5 space-y-10 md:pt-4">
                        {contactInfo.map((info) => {
                            const IconComponent = info.icon;
                            return (
                                <div key={info.id} className="flex items-start gap-6">
                                    <IconComponent className="text-2xl text-black mt-1 shrink-0" />
                                    <div>
                                        <h3 className="text-black font-medium text-xl sm:text-2xl">
                                            {info.title}
                                        </h3>
                                        {info.lines.map((line, index) => (
                                            <p key={index} className="text-black text-base mt-1">
                                                {line}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Right: Contact Form */}
                    <form onSubmit={handleSubmit} className="md:col-span-7 space-y-7">
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-black font-medium text-base mb-3"
                            >
                                Your name
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                placeholder="Abc"
                                value={formData.name}
                                onChange={handleChange}
                                className={inputStyle}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="block text-black font-medium text-base mb-3"
                            >
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                placeholder="Abc@def.com"
                                value={formData.email}
                                onChange={handleChange}
                                className={inputStyle}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="subject"
                                className="block text-black font-medium text-base mb-3"
                            >
                                Subject
                            </label>
                            <input
                                id="subject"
                                name="subject"
                                type="text"
                                placeholder="This is an optional"
                                value={formData.subject}
                                onChange={handleChange}
                                className={inputStyle}
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="message"
                                className="block text-black font-medium text-base mb-3"
                            >
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows="4"
                                required
                                placeholder="Hi! I'd like to ask about"
                                value={formData.message}
                                onChange={handleChange}
                                className={`${inputStyle} resize-none`}
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-primary hover:bg-primary-dark text-white font-medium text-base rounded-[5px] px-16 sm:px-20 py-3.5 transition-colors cursor-pointer"
                        >
                            Submit
                        </button>

                        {submitted && (
                            <p className="text-badge-new font-medium text-sm">
                                Thank you! Your message has been sent successfully.
                            </p>
                        )}
                    </form>
                </div>
            </section>

            <FeaturesBar />
        </main>
    );
}

export default Contact;