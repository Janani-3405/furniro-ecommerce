import { useState } from "react";
import { FaUser, FaCalendarAlt, FaTag, FaSearch } from "react-icons/fa";
import PageBanner from "../components/PageBanner";
import FeaturesBar from "../components/FeaturesBar";
import { blogPosts, blogCategories } from "../data/blogData";

const POSTS_PER_PAGE = 3;

function Blog() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [expandedId, setExpandedId] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);

    // Filter posts by category & search query
    const filteredPosts = blogPosts.filter((post) => {
        const matchesCategory =
            selectedCategory === "All" || post.category === selectedCategory;
        const query = searchQuery.trim().toLowerCase();
        const matchesSearch =
            !query ||
            post.title.toLowerCase().includes(query) ||
            post.excerpt.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE) || 1;
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const paginatedPosts = filteredPosts.slice(
        startIndex,
        startIndex + POSTS_PER_PAGE
    );

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 300, behavior: "smooth" });
    };

    const handleCategoryClick = (cat) => {
        setSelectedCategory(cat);
        setCurrentPage(1);
    };

    return (
        <main>
            <PageBanner title="Blog" />

            <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
                    {/* Left: Blog Posts Feed */}
                    <div className="lg:col-span-8 space-y-12">
                        {paginatedPosts.length === 0 ? (
                            <p className="text-muted text-center py-12 bg-surface rounded-[10px]">
                                No blog posts found for your search.
                            </p>
                        ) : (
                            paginatedPosts.map((post) => {
                                const isExpanded = expandedId === post.id;
                                return (
                                    <article key={post.id}>
                                        {/* Post Image */}
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-[260px] sm:h-[420px] object-cover rounded-[10px] bg-surface"
                                        />

                                        {/* Meta Info */}
                                        <div className="flex flex-wrap items-center gap-6 text-[#9F9F9F] text-sm sm:text-base mt-4">
                                            <span className="flex items-center gap-2">
                                                <FaUser /> {post.author}
                                            </span>
                                            <span className="flex items-center gap-2">
                                                <FaCalendarAlt /> {post.date}
                                            </span>
                                            <span className="flex items-center gap-2">
                                                <FaTag /> {post.category}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h2 className="text-black font-medium text-2xl sm:text-[30px] mt-4">
                                            {post.title}
                                        </h2>

                                        {/* Excerpt / Expanded Content */}
                                        <p className="text-[#9F9F9F] text-sm sm:text-base leading-relaxed mt-3 text-justify">
                                            {post.excerpt}
                                            {isExpanded && ` ${post.fullText}`}
                                        </p>

                                        {/* Read More Toggle */}
                                        <button
                                            onClick={() =>
                                                setExpandedId(isExpanded ? null : post.id)
                                            }
                                            className="mt-6 text-black text-base border-b border-black pb-1 hover:text-primary hover:border-primary transition-colors cursor-pointer"
                                        >
                                            {isExpanded ? "Read less" : "Read more"}
                                        </button>
                                    </article>
                                );
                            })
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex items-center justify-center gap-4 sm:gap-7 pt-6">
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
                                        className="h-12 sm:h-[60px] px-6 rounded-[10px] bg-[#F9F1E7] text-black text-lg sm:text-xl font-light hover:bg-primary hover:text-white transition-colors cursor-pointer"
                                    >
                                        Next
                                    </button>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right: Sidebar */}
                    <aside className="lg:col-span-4 space-y-12">
                        {/* Search Box */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search posts..."
                                value={searchQuery}
                                onChange={(e) => {
                                    setSearchQuery(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="w-full h-14 border border-[#9F9F9F] rounded-[10px] pl-4 pr-12 text-black focus:outline-none focus:border-primary"
                            />
                            <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-black text-lg" />
                        </div>

                        {/* Categories */}
                        <div className="px-2 sm:px-6">
                            <h3 className="text-black font-medium text-2xl mb-7">
                                Categories
                            </h3>
                            <ul className="space-y-6">
                                <li className="flex items-center justify-between">
                                    <button
                                        onClick={() => handleCategoryClick("All")}
                                        className={`cursor-pointer transition-colors ${selectedCategory === "All"
                                                ? "text-primary font-medium"
                                                : "text-[#9F9F9F] hover:text-black"
                                            }`}
                                    >
                                        All
                                    </button>
                                    <span className="text-[#9F9F9F]">{blogPosts.length}</span>
                                </li>

                                {blogCategories.map((cat) => {
                                    const count = blogPosts.filter(
                                        (p) => p.category === cat
                                    ).length;
                                    return (
                                        <li
                                            key={cat}
                                            className="flex items-center justify-between"
                                        >
                                            <button
                                                onClick={() => handleCategoryClick(cat)}
                                                className={`cursor-pointer transition-colors ${selectedCategory === cat
                                                        ? "text-primary font-medium"
                                                        : "text-[#9F9F9F] hover:text-black"
                                                    }`}
                                            >
                                                {cat}
                                            </button>
                                            <span className="text-[#9F9F9F]">{count}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        {/* Recent Posts */}
                        <div className="px-2 sm:px-6">
                            <h3 className="text-black font-medium text-2xl mb-7">
                                Recent Posts
                            </h3>
                            <div className="space-y-7">
                                {blogPosts.slice(0, 5).map((post) => (
                                    <button
                                        key={post.id}
                                        onClick={() => {
                                            setSelectedCategory("All");
                                            setSearchQuery(post.title);
                                            setCurrentPage(1);
                                        }}
                                        className="flex items-center gap-4 text-left group cursor-pointer w-full"
                                    >
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-20 h-20 rounded-[10px] object-cover shrink-0 bg-surface"
                                        />
                                        <div>
                                            <h4 className="text-black text-sm font-normal group-hover:text-primary transition-colors line-clamp-2">
                                                {post.title}
                                            </h4>
                                            <p className="text-[#9F9F9F] text-xs mt-1">{post.date}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </section>

            <FeaturesBar />
        </main>
    );
}

export default Blog;