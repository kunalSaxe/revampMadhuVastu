"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, Play } from "lucide-react";
import InstagramIcon from "./InstagramIcon";
import SectionHeader from "./SectionHeader";
import { siteConfig } from "@/lib/data";
import {
  getEmbedUrl,
  splitPosts,
  type InstagramPost,
} from "@/lib/instagram";

interface InstagramFeedProps {
  posts: InstagramPost[];
  source: "api" | "manual";
}

function ReelCard({ post }: { post: InstagramPost }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-[260px] shrink-0 snap-center sm:w-[300px]">
      <div className="glow-border relative aspect-[9/16] overflow-hidden rounded-lg bg-[#1a0f0a]">
        {!loaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            {post.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={post.imageUrl}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-40"
              />
            ) : null}
            <div className="relative z-10 h-9 w-9 animate-spin rounded-full border-2 border-[#d4af37]/20 border-t-[#d4af37]" />
          </div>
        )}

        <iframe
          src={getEmbedUrl(post.permalink)}
          title={post.caption ?? "Instagram Reel"}
          className={`h-full w-full border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          allowFullScreen
          scrolling="no"
          loading="lazy"
          onLoad={() => setLoaded(true)}
        />

        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-black/60 px-2.5 py-1 text-[10px] font-bold tracking-widest text-[#d4af37] uppercase backdrop-blur-sm">
          <Play className="h-3 w-3 fill-[#d4af37]" />
          Reel
        </div>
      </div>

      {post.caption && (
        <p className="mt-3 line-clamp-2 px-1 text-sm text-[#f5e6d3]/60">
          {post.caption}
        </p>
      )}
    </div>
  );
}

function ImageCard({ post, index }: { post: InstagramPost; index: number }) {
  return (
    <motion.a
      href={post.permalink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      whileHover={{ y: -6 }}
      className="group relative aspect-square overflow-hidden rounded-lg border border-[#d4af37]/10 bg-[#1a0f0a]/60"
    >
      {post.imageUrl.startsWith("/") ? (
        <Image
          src={post.imageUrl}
          alt={post.caption ?? "Instagram post"}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.imageUrl}
          alt={post.caption ?? "Instagram post"}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      )}

      {post.type === "video" && (
        <div className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur-sm">
          <Play className="h-4 w-4 fill-white text-white" />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#6b0f1a]/90 via-[#6b0f1a]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        {post.caption && (
          <p className="line-clamp-2 text-sm text-[#fff8f0]/90">{post.caption}</p>
        )}
        <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#d4af37] uppercase">
          <InstagramIcon className="h-3.5 w-3.5" />
          View on Instagram
        </span>
      </div>
    </motion.a>
  );
}

export default function InstagramFeed({ posts, source }: InstagramFeedProps) {
  const { instagram } = siteConfig;
  const { reels, others } = splitPosts(posts);
  const reelScrollRef = useRef<HTMLDivElement>(null);

  const scrollReels = (dir: "left" | "right") => {
    reelScrollRef.current?.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section id="instagram" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#6b0f1a]/8 to-transparent" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeader subtitle="Follow Us" title="Instagram & Reels" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col items-center justify-between gap-4 sm:flex-row"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#d4af37]/30 bg-gradient-to-br from-[#d4af37]/20 to-[#6b0f1a]/20">
              <InstagramIcon className="h-6 w-6 text-[#d4af37]" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-[#fff8f0]">
                @{instagram.handle}
              </p>
              <p className="text-sm text-[#f5e6d3]/50">
                Reels, poojan highlights &amp; vastu insights
              </p>
            </div>
          </div>

          <a
            href={instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline group inline-flex shrink-0"
          >
            <InstagramIcon className="h-4 w-4" />
            Follow on Instagram
            <ExternalLink className="h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100" />
          </a>
        </motion.div>

        {reels.length > 0 && (
          <div className="mb-14">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold text-[#fff8f0]">
                <span className="text-[#d4af37]">✦</span> Latest Reels
              </h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollReels("left")}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4af37]/25 text-[#d4af37] transition-colors hover:bg-[#d4af37]/10"
                  aria-label="Scroll reels left"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollReels("right")}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#d4af37]/25 text-[#d4af37] transition-colors hover:bg-[#d4af37]/10"
                  aria-label="Scroll reels right"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div
              ref={reelScrollRef}
              className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#d4af37]/20"
            >
              {reels.map((post) => (
                <ReelCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}

        {others.length > 0 ? (
          <div>
            {reels.length > 0 && (
              <h3 className="mb-5 font-display text-xl font-semibold text-[#fff8f0]">
                <span className="text-[#d4af37]">✦</span> Posts
              </h3>
            )}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((post, i) => (
                <ImageCard key={post.id} post={post} index={i} />
              ))}
            </div>
          </div>
        ) : reels.length === 0 ? (
          <div className="glass-card glow-border flex min-h-[280px] flex-col items-center justify-center rounded-lg p-10 text-center">
            <InstagramIcon className="mb-4 h-10 w-10 text-[#d4af37]/60" />
            <p className="font-display text-lg text-[#fff8f0]">No posts yet</p>
            <p className="mt-2 max-w-md text-sm text-[#f5e6d3]/50">
              Add reel links in{" "}
              <code className="text-[#d4af37]/70">data.ts</code> or connect the
              Instagram API for auto-sync.
            </p>
            <a
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6 inline-flex"
            >
              <InstagramIcon className="h-4 w-4" />@{instagram.handle}
            </a>
          </div>
        ) : null}

        {source === "manual" && posts.length > 0 && (
          <p className="mt-8 text-center text-xs text-[#f5e6d3]/35">
            Add reel URLs with{" "}
            <code className="text-[#d4af37]/60">type: &quot;reel&quot;</code> in{" "}
            <code className="text-[#d4af37]/60">instagramManualPosts</code>{" "}
            inside <code className="text-[#d4af37]/60">data.ts</code>, or set{" "}
            <code className="text-[#d4af37]/60">INSTAGRAM_ACCESS_TOKEN</code> for
            live sync.
          </p>
        )}
      </div>
    </section>
  );
}
