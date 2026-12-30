"use client";
import Herosection from '../components/Herosection';
import Container from '../components/Container';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { fadeUp, stagger } from '@/exporter';
import { BLOG_CATEGORIES, blogPosts } from '@/data';
import Footer from '../components/Footer';
import { useEffect, useMemo, useState } from 'react';
import StrategicReviewCTA from '../components/StrategicReviewCTA';
import BlogPostsGrid, { FeaturedPost } from '../components/BlogPostsGrid';

const POSTS_PER_PAGE = 6;
const ALL = "All Insights";

const Code = () => {
    const filters: string[] = [ALL, ...BLOG_CATEGORIES];
    const [activeFilter, setActiveFilter] = useState<string>(ALL);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const filteredPosts = useMemo(() => {
        return blogPosts.filter((post) => {
            const matchesCategory =
                activeFilter === ALL ||
                post.category?.toLowerCase() === activeFilter.toLowerCase();

            const query = searchQuery.trim().toLowerCase();
            const matchesSearch =
                !query ||
                post.title?.toLowerCase().includes(query) ||
                post.excerpt?.toLowerCase().includes(query) ||
                post.category.toLowerCase().includes(query) ||
                post.tags.some((tag) => tag.toLowerCase().includes(query));

            return matchesCategory && matchesSearch;
        });
    }, [activeFilter, searchQuery]);

    // The newest finished article gets the large card, only on the full list
    const featured = activeFilter === ALL && !searchQuery.trim() ? blogPosts.find((p) => p.slug) : undefined;
    const listPosts = filteredPosts.filter((p) => p.id !== featured?.id);

    const totalPages = Math.max(1, Math.ceil(listPosts.length / POSTS_PER_PAGE));

    // Links from an article open the list with a category or a search already chosen
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const category = params.get("category");
        const search = params.get("search");
        // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only known in the browser
        if (category && filters.includes(category)) setActiveFilter(category);
        if (search) setSearchQuery(search.slice(0, 60));
        // eslint-disable-next-line react-hooks/exhaustive-deps -- run once, when the page opens
    }, []);

    useEffect(() => {
        setCurrentPage(1);
    }, [activeFilter, searchQuery]);

    const paginatedPosts = useMemo(() => {
        const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
        return listPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
    }, [listPosts, currentPage]);

    const paginationItems = useMemo<(number | "ellipsis")[]>(() => {
        if (totalPages <= 5) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        if (currentPage <= 3) {
            return [1, 2, 3, "ellipsis", totalPages];
        }

        if (currentPage >= totalPages - 2) {
            return [1, "ellipsis", totalPages - 2, totalPages - 1, totalPages];
        }

        return [1, "ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", totalPages];
    }, [currentPage, totalPages]);

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        document.getElementById("articles")?.scrollIntoView({ behavior: "smooth" });
    };

    const handleResetFilters = () => {
        setActiveFilter(ALL);
        setSearchQuery("");
        setCurrentPage(1);
    };

    return (
        <main>
            <Herosection
                uptext='Insights'
                title=<>
                    Clear Thinking for <br className='xl:block hidden' />  Products, Systems, <span className="highlight">and Growth</span>
                </>
                description="Practical insights on building digital products, designing better systems, using AI thoughtfully, and creating experiences that perform."
                image="/images/blog.webp"
                mobileImage="/images/blog-mobile-hero.webp"
                primaryButton={{
                    text: "Explore Insights",
                    slug: "#articles",
                }}
                info="Practical thinking from the team behind the systems."
                isTrustBar={false}
            />
            <section className='section-gap relative z-0'>
                <Container>
                    <div id="articles" className="scroll-mt-28">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                            <div>
                                <h2>Latest <span className="highlight">Insights</span></h2>
                                <p className="intro max-w-2xl">Explore ideas, guides and perspectives on building better digital products.</p>
                            </div>
                            <div className="relative w-full shrink-0 sm:max-w-sm lg:w-80">
                                <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" aria-hidden="true" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search articles or topics..."
                                    aria-label="Search articles"
                                    className="h-12 w-full rounded-xl border border-gray-300 bg-white pl-11 pr-11 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-gray-500 focus:border-primary focus:ring-[3px] focus:ring-primary/15"
                                />
                                {searchQuery && (
                                    <button type="button" onClick={() => setSearchQuery("")} aria-label="Clear search" className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted hover:bg-hover hover:text-ink">
                                        <X className="h-[18px] w-[18px]" />
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="mt-7 mb-8 flex flex-wrap gap-2.5" role="group" aria-label="Filter articles">
                            {filters.map((name) => (
                                <button
                                    key={name}
                                    type="button"
                                    aria-pressed={activeFilter === name}
                                    onClick={() => setActiveFilter(name)}
                                    className={`cursor-pointer rounded-xl px-4 py-2.5 text-[15px] font-semibold transition-colors duration-200 ${activeFilter === name
                                        ? "bg-ink text-white"
                                        : "bg-surface-soft text-ink shadow-[0_0_0_1px_#dfe5dc] hover:bg-hover"
                                        }`}
                                >
                                    {name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {featured && currentPage === 1 && <FeaturedPost post={featured} />}

                    {paginatedPosts.length > 0 ? (
                        <BlogPostsGrid
                            posts={paginatedPosts}
                            listKey={`${activeFilter}-${searchQuery}-${currentPage}`}
                            stagger={stagger}
                            fadeUp={fadeUp}
                        />
                    ) : (
                        <div className="mt-8 rounded-2xl border border-gray-200 bg-white py-14 px-6 text-center shadow-xs">
                            <p className="text-lg font-semibold text-ink">
                                No articles found
                            </p>
                            <p className="mt-1.5 text-sm text-gray-600">
                                {searchQuery.trim()
                                    ? `No posts matched "${searchQuery.trim()}"${activeFilter !== ALL ? ` in ${activeFilter}` : ""}.`
                                    : `There are no posts available in ${activeFilter} right now.`}
                            </p>
                            <button
                                type="button"
                                onClick={handleResetFilters}
                                className="mt-5 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}

                    {/* Pagination */}
                    {listPosts.length > POSTS_PER_PAGE && (
                        <nav
                            aria-label="Blog pagination"
                            className="mt-[30px] flex items-center justify-center gap-2.5"
                        >
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() => handlePageChange(currentPage - 1)}
                                aria-label="Previous page"
                                className="w-10 h-10 rounded-xl disabled:cursor-not-allowed bg-white text-ink border border-gray-200 hover:text-primary flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>

                            {paginationItems.map((item, idx) =>
                                item === "ellipsis" ? (
                                    <span
                                        key={`ellipsis-${idx}`}
                                        className="px-2 text-gray-500 select-none font-medium"
                                    >
                                        ...
                                    </span>
                                ) : (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => handlePageChange(item)}
                                        aria-current={currentPage === item ? "page" : undefined}
                                        className={`w-10 h-10 rounded-xl text-sm font-semibold flex items-center justify-center transition-colors cursor-pointer ${currentPage === item
                                            ? "bg-primary text-white shadow-sm"
                                            : "bg-white text-ink border border-gray-200 hover:text-primary"
                                            }`}
                                    >
                                        {item}
                                    </button>
                                )
                            )}

                            <button
                                type="button"
                                disabled={currentPage === totalPages}
                                onClick={() => handlePageChange(currentPage + 1)}
                                aria-label="Next page"
                                className="w-10 h-10 rounded-xl disabled:cursor-not-allowed bg-white text-ink border border-gray-200 hover:text-primary flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </nav>
                    )}
                </Container>
            </section>
            <div className="bg-surface">

                <StrategicReviewCTA
                    uptext="From insight to action"
                    headingHtml='Good Thinking Should <br class="xl:block hidden"> <span class="highlight">Lead Somewhere.</span>'
                    subheading="Have a product, platform, or engineering challenge you're thinking through? Talk it over with our senior team before making your next technology decision."
                    primaryButton={{
                        href: "/contact",
                        label: "Start a Conversation",
                        isArrow: true
                    }}
                    secondaryButton={{ href: "/case-studies", label: "View Case Studies" }}
                    sublineHtml=''
                />
            </div>
            <Footer />
        </main>
    );
};

export default Code;