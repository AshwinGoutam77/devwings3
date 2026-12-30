"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Calendar, Timer } from "lucide-react";
import type { BlogEntry } from "@/data";

interface BlogPostsGridProps {
    posts: BlogEntry[];
    fadeUp: Variants;
    stagger?: Variants;
    /** Changes when the list changes, so the cards appear again */
    listKey?: string;
}

const Meta = ({ post }: { post: BlogEntry }) => (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-muted">
        <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" aria-hidden="true" />{post.date}</span>
        <span className="flex items-center gap-2"><Timer className="h-4 w-4 text-primary" aria-hidden="true" />{post.readTime}</span>
    </div>
);

const Category = ({ children }: { children: string }) => (
    <span className="w-fit rounded-lg bg-primary/10 px-3 py-1 text-[13px] font-semibold text-primary">{children}</span>
);

/** Large card for the newest finished article. */
export const FeaturedPost = ({ post }: { post: BlogEntry }) => (
    <article className="group relative mb-8 grid overflow-hidden rounded-3xl bg-white shadow-[0_0_0_1px_#e2e8df,0_18px_44px_-34px_rgba(16,36,26,0.5)] transition-shadow duration-300 hover:shadow-[0_0_0_1px_#e2e8df,0_30px_60px_-30px_rgba(16,36,26,0.5)] lg:grid-cols-[1.15fr_1fr]">
        <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[400px]">
            <Image src={post.image} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
            <span className="absolute left-4 top-4 rounded-lg bg-lime-bg px-3 py-1.5 text-sm font-bold text-ink">Featured</span>
        </div>
        <div className="flex flex-col justify-center gap-4 p-6 sm:p-9">
            <Category>{post.category}</Category>
            <h3 className="text-[26px]! leading-tight! sm:text-[32px]!">
                <Link href={post.slug} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-3xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary">
                    {post.title}
                </Link>
            </h3>
            <p className="card-description text-base!">{post.excerpt}</p>
            <Meta post={post} />
            <span aria-hidden="true" className="mt-1 inline-flex items-center gap-2 font-bold text-primary">
                Read Article <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
        </div>
    </article>
);

const BlogPostsGrid = ({ posts, fadeUp, stagger, listKey }: BlogPostsGridProps) => (
    <motion.div
        key={listKey}
        variants={stagger}
        initial={stagger ? "hidden" : false}
        whileInView={stagger ? "show" : undefined}
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
        {posts.map((post) => (
            <motion.article
                key={post.id}
                variants={stagger ? fadeUp : undefined}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_#e2e8df] ${post.slug ? "transition-shadow duration-300 hover:shadow-[0_0_0_1px_#e2e8df,0_24px_46px_-26px_rgba(16,36,26,0.55)]" : ""}`}
            >
                <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={post.image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className={`object-cover ${post.slug ? "transition-transform duration-700 ease-out group-hover:scale-[1.04]" : ""}`} />
                </div>
                <div className="flex flex-1 flex-col gap-3.5 p-6">
                    <Category>{post.category}</Category>
                    <h3 className="card-title mb-0! line-clamp-3">
                        {post.slug ? (
                            <Link href={post.slug} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary">
                                {post.title}
                            </Link>
                        ) : (
                            post.title
                        )}
                    </h3>
                    <p className="card-description line-clamp-4">{post.excerpt}</p>
                    <div className="mt-auto border-t border-gray-200 pt-4">
                        <Meta post={post} />
                        {post.slug ? (
                            <span aria-hidden="true" className="mt-3.5 inline-flex items-center gap-2 font-bold text-primary">
                                Read Article <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                            </span>
                        ) : (
                            <span className="mt-3.5 block font-semibold text-muted">Coming soon</span>
                        )}
                    </div>
                </div>
            </motion.article>
        ))}
    </motion.div>
);

export default BlogPostsGrid;
