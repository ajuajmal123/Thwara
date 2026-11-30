"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getArticles, getFictions, getFolklore, getWebzines } from "@/services/strapiServices";
import { fieldsOf, coverOf } from "@/lib/content";
import type { ContentRow } from "@/types/schema";

// ─── Types ────────────────────────────────────────────────────────────────────
interface HomeArticle { id: number; title: string; author: string; category: string; slug: string; coverImage: string; }
interface HomeFiction { id: number; title: string; author: string; type: string; slug: string; }
interface HomeFolklore { id: number; title: string; author: string; slug: string; coverImage: string; }
interface HomeWebzine { id: number; title: string; date: string; slug: string; coverImage: string; category: string; }

// ─── Empty / Coming-soon card ─────────────────────────────────────────────────
function ComingSoon({ label }: { label: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-14 gap-3 border-2 border-dashed border-(--color-brand-border) rounded-lg bg-neutral-50">
      <span className="text-4xl">✦</span>
      <p className="text-black font-bold text-lg">{label}</p>
      <p className="text-neutral-500 text-sm">Content is being prepared — check back soon.</p>
    </div>
  );
}

// ─── Section skeleton while loading ──────────────────────────────────────────
function LoadingDots() {
  return (
    <div className="col-span-full flex items-center justify-center py-12 gap-2">
      {[0, 1, 2].map((i) => (
        <span key={i} className="w-2 h-2 rounded-full bg-(--color-brand-red) animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Home() {
  // Splash
  const [showSplash, setShowSplash] = useState(true);
  const mounted = useRef(false);

  // Data
  const [articles, setArticles] = useState<HomeArticle[] | null>(null);
  const [fictions, setFictions] = useState<HomeFiction[] | null>(null);
  const [folklores, setFolklores] = useState<HomeFolklore[] | null>(null);
  const [webzines, setWebzines] = useState<HomeWebzine[] | null>(null);

  // Splash timer — runs independently so Strict Mode's mount/unmount/mount
  // cycle in dev always ends with a live timer.
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (mounted.current) return;
    mounted.current = true;

    // Fetch all sections in parallel — each fails gracefully
    Promise.allSettled([
      getArticles(1, 3),
      getFictions(1, 4),
      getFolklore(1, 3),
      getWebzines(),
    ]).then(([artRes, ficRes, folRes, webRes]) => {
      const rowsOf = (res: PromiseSettledResult<{ data: ContentRow[] }>): ContentRow[] =>
        res.status === "fulfilled" ? res.value?.data ?? [] : [];

      setArticles(rowsOf(artRes).slice(0, 3).map((e) => {
        const a = fieldsOf(e);
        return {
          id: e.id,
          title: a.title || `Article #${e.id}`,
          author: a.author_name || a.authorName || "Thwara Editorial",
          category: a.domain || "Article",
          slug: a.slug || String(e.id),
          coverImage: coverOf(a),
        };
      }));

      setFictions(rowsOf(ficRes).slice(0, 4).map((e) => {
        const a = fieldsOf(e);
        return {
          id: e.id,
          title: a.title || `Fiction #${e.id}`,
          author: a.author_name || a.authorName || "Thwara",
          type: a.genre || a.domain || "Short Story",
          slug: a.slug || String(e.id),
        };
      }));

      setFolklores(rowsOf(folRes).slice(0, 3).map((e) => {
        const a = fieldsOf(e);
        return {
          id: e.id,
          title: a.title || `Folklore #${e.id}`,
          author: a.narrator_name || a.narratorName || "Thwara Archive",
          slug: a.slug || String(e.id),
          coverImage: coverOf(a),
        };
      }));

      setWebzines(rowsOf(webRes).slice(0, 3).map((e) => {
        const a = fieldsOf(e);
        return {
          id: e.id,
          title: a.title || a.webzine_name || a.webzineName || `Issue #${e.id}`,
          date: a.date || "",
          slug: a.slug || String(e.id),
          category: a.domain || "Visual Essay",
          coverImage: coverOf(a),
        };
      }));
    });
  }, []);

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-white z-100 flex items-center justify-center">
        <Image
          src="/image.png"
          alt="THWARA Logo"
          width={160}
          height={135}
          className="animate-pulse w-40 h-33.75 md:w-auto md:h-32 object-contain"
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-350 mx-auto px-2 sm:px-4 py-4 sm:py-6 flex flex-col gap-4 sm:gap-8">

      {/* Quote */}
      <section className="border-4 border-(--color-brand-border) p-4 sm:p-8 md:p-12 rounded-lg bg-white flex flex-col">
        <div className="flex flex-col gap-2 sm:gap-4 max-w-3xl mx-auto w-full">
          {/* Opening mark sits in its own 0.4em row above "We". The closing mark
              sits raised just after "carry." (top-right of the word) from a
              zero-height wrapper, so it never changes the line height. -1em is
              in the heading's font size; the 0.2em lift is in the mark's own size.
              The 0.4em spacer row after the text mirrors the opening mark's row. */}
          <span aria-hidden="true" className="block h-[0.4em] -mb-1.5 sm:-mb-3 overflow-visible text-(--color-brand-red) text-3xl md:text-6xl font-serif font-bold leading-none text-left">&ldquo;</span>
          <h2 className="text-[15px] sm:text-base md:text-2xl lg:text-3xl font-bold text-black italic leading-relaxed text-left px-1 sm:px-2 md:px-4">
            We never read with our eyes alone. We read through the social, cultural, and historical lenses <span className="whitespace-nowrap">we carry.<span aria-hidden="true" className="relative inline-block w-[0.6em] h-0"><span className="absolute left-0 top-[-1em]"><span className="block translate-y-[-0.2em] text-(--color-brand-red) text-3xl md:text-6xl font-serif not-italic leading-none">&rdquo;</span></span></span></span>
          </h2>
          <span aria-hidden="true" className="block h-[0.4em] text-3xl md:text-6xl leading-none" />
        </div>
      </section>

      {/* ── Articles ─────────────────────────────────────────────────────── */}
      <section className="border-4 border-(--color-brand-border) p-3 sm:p-6 rounded-lg bg-white flex flex-col gap-4">
        <div className="flex items-center justify-between border-b-2 border-(--color-brand-border) pb-3">
          <h2 className="text-2xl font-bold uppercase text-black underline decoration-(--color-brand-green) underline-offset-8">Articles</h2>
          <Link href="/articles" className="text-(--color-brand-red) font-bold text-sm flex items-center gap-1">View All <span>→</span></Link>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {articles === null ? (
            <LoadingDots />
          ) : articles.length === 0 ? (
            <ComingSoon label="Articles & Essays" />
          ) : (
            articles.map((item) => (
              <Link
                key={item.id}
                href={`/articles/${item.slug}`}
                className="flex flex-col md:flex-row gap-4 border-2 border-(--color-brand-border) rounded p-3 group hover:shadow-md transition-shadow bg-white overflow-hidden"
              >
                {item.coverImage ? (
                  <img src={item.coverImage} alt={item.title} className="md:w-1/4 aspect-video object-cover rounded border-2 border-(--color-brand-border) shrink-0" loading="lazy" />
                ) : (
                  <div className="md:w-1/4 aspect-video bg-neutral-100 rounded border-2 border-(--color-brand-border) shrink-0 flex items-center justify-center">
                    <span className="text-3xl text-(--color-brand-red)">✦</span>
                  </div>
                )}
                <div className="flex flex-col gap-2 justify-center text-left min-w-0 flex-1 overflow-hidden">
                  <span className="text-(--color-brand-red) font-bold text-xs uppercase">{item.category}</span>
                  <h3 className="text-xl font-bold uppercase text-black group-hover:text-(--color-brand-red) transition-colors leading-tight wrap-anywhere">{item.title}</h3>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-black text-xs">
                    <span className="font-bold truncate max-w-50">{item.author}</span>
                    <span className="text-(--color-brand-red) font-bold group-hover:underline">Read Article →</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* ── Webzine ───────────────────────────────────────────────────────── */}
      <section className="border-4 border-(--color-brand-border) rounded-lg p-4 sm:p-6 bg-white flex flex-col gap-4 sm:gap-6">
        <div className="flex items-center justify-between border-b-2 border-(--color-brand-border) pb-3">
          <h2 className="text-2xl font-bold uppercase text-black underline decoration-(--color-brand-red) underline-offset-8">Webzine</h2>
          <Link href="/webzine" className="text-(--color-brand-red) font-bold text-sm flex items-center gap-1">View All <span>→</span></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {webzines === null ? (
            <LoadingDots />
          ) : webzines.length === 0 ? (
            <ComingSoon label="Webzine Issues" />
          ) : (
            webzines.map((item) => (
              <Link key={item.id} href={`/webzine/${item.slug}`} className="flex flex-col gap-3 border-2 border-(--color-brand-border) p-3 rounded bg-white items-center text-center group hover:shadow-md transition-all hover:-translate-y-1 overflow-hidden">
                {item.coverImage ? (
                  <img src={item.coverImage} alt={item.title} className="w-full aspect-3/4 object-cover rounded border-2 border-(--color-brand-border)" loading="lazy" />
                ) : (
                  <div className="w-full aspect-3/4 bg-neutral-100 rounded border-2 border-(--color-brand-border) flex items-center justify-center">
                    <span className="text-5xl text-(--color-brand-red)">✦</span>
                  </div>
                )}
                <span className="text-(--color-brand-red) font-bold text-[10px] uppercase tracking-widest">{item.category}</span>
                <h3 className="text-lg font-bold uppercase text-black group-hover:text-(--color-brand-red) transition-colors line-clamp-1 wrap-anywhere">{item.title}</h3>
                <p className="text-xs text-neutral-500 font-medium">{item.date}</p>
                <span className="border-2 border-(--color-brand-red) text-black py-1 px-4 rounded text-sm font-bold group-hover:bg-(--color-brand-red) group-hover:text-white transition-colors uppercase">READ NOW</span>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* ── Fiction ───────────────────────────────────────────────────────── */}
      <section className="border-4 border-(--color-brand-border) p-3 sm:p-4 rounded-lg bg-white flex flex-col gap-3 sm:gap-4">
        <div className="flex items-center justify-between border-b-2 border-(--color-brand-border) pb-3">
          <h2 className="text-2xl font-bold uppercase text-black underline decoration-(--color-brand-green) underline-offset-8">Fiction</h2>
          <Link href="/fiction" className="text-(--color-brand-red) font-bold text-sm flex items-center gap-1">View All <span>→</span></Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fictions === null ? (
            <LoadingDots />
          ) : fictions.length === 0 ? (
            <ComingSoon label="Fiction & Stories" />
          ) : (
            fictions.map((item) => (
              <Link key={item.id} href={`/fiction/${item.slug}`} className="flex border-2 border-(--color-brand-border) p-3 rounded bg-white items-center gap-4 group hover:shadow-md transition-shadow overflow-hidden">
                <div className="w-14 h-14 rounded-full bg-neutral-100 border-2 border-(--color-brand-border) shrink-0 flex items-center justify-center">
                  <span className="text-2xl text-(--color-brand-red)">✦</span>
                </div>
                <div className="flex flex-col gap-1 text-left min-w-0 flex-1 overflow-hidden">
                  <h3 className="text-lg font-bold uppercase text-black group-hover:text-(--color-brand-red) transition-colors leading-tight line-clamp-2 wrap-anywhere">{item.title}</h3>
                  <span className="text-xs text-black font-bold truncate">{item.type} · By {item.author}</span>
                  <span className="text-(--color-brand-red) font-bold text-xs mt-1 flex gap-1 items-center">Read <span className="text-sm">→</span></span>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* ── Folklore ──────────────────────────────────────────────────────── */}
      <section className="border-4 border-(--color-brand-border) p-3 sm:p-4 rounded-lg bg-white flex flex-col gap-3 sm:gap-4">
        <div className="flex items-center justify-between border-b-2 border-(--color-brand-border) pb-3">
          <h2 className="text-2xl font-bold uppercase text-black underline decoration-(--color-brand-red) underline-offset-8">Folklore</h2>
          <Link href="/folklore" className="text-(--color-brand-red) font-bold text-sm flex items-center gap-1">View All <span>→</span></Link>
        </div>
        <div className="flex flex-col gap-4">
          {folklores === null ? (
            <LoadingDots />
          ) : folklores.length === 0 ? (
            <ComingSoon label="Folklore & Oral Studies" />
          ) : (
            folklores.map((item) => (
              <Link key={item.id} href={`/folklore/${item.slug}`} className="flex flex-col md:flex-row gap-4 border-2 border-(--color-brand-border) rounded p-3 group hover:shadow-md transition-shadow bg-white overflow-hidden">
                {item.coverImage ? (
                  <img src={item.coverImage} alt={item.title} className="md:w-1/4 aspect-video object-cover rounded border-2 border-(--color-brand-border) shrink-0" loading="lazy" />
                ) : (
                  <div className="md:w-1/4 aspect-video bg-neutral-100 rounded border-2 border-(--color-brand-border) shrink-0 flex items-center justify-center">
                    <span className="text-3xl text-(--color-brand-red)">✦</span>
                  </div>
                )}
                <div className="flex flex-col gap-2 justify-center text-left w-full min-w-0 flex-1 overflow-hidden">
                  <h3 className="text-xl font-bold uppercase text-black group-hover:text-(--color-brand-red) transition-colors wrap-anywhere">{item.title}</h3>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-black text-xs">
                    <span className="font-bold truncate max-w-50">{item.author}</span>
                    <span>|</span>
                    <span className="text-(--color-brand-red) font-bold group-hover:underline">Explore →</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* ── Newsletter ────────────────────────────────────────────────────── */}
      <section className="border-4 border-(--color-brand-border) rounded-lg p-5 sm:p-8 bg-white flex flex-col items-center gap-4 sm:gap-6 justify-center">
        <h2 className="text-3xl font-bold uppercase text-black underline decoration-(--color-brand-green) underline-offset-8">Join Our Newsletter</h2>
        <form className="w-full max-w-lg flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col gap-1">
            <label className="text-black font-bold uppercase text-xs">Email Address</label>
            <input type="email" placeholder="hello@example.com" className="border-2 border-(--color-brand-border) rounded px-3 py-2 text-black focus:outline-none focus:border-(--color-brand-red) transition-colors" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-black font-bold uppercase text-xs">WhatsApp Number</label>
            <input type="tel" placeholder="+1234567890" className="border-2 border-(--color-brand-border) rounded px-3 py-2 text-black focus:outline-none focus:border-(--color-brand-red) transition-colors" />
          </div>
          <div className="flex items-center gap-2 mt-1">
            <input type="checkbox" id="privacy-newsletter" className="w-4 h-4 accent-black border-(--color-brand-border) rounded cursor-pointer" required />
            <label htmlFor="privacy-newsletter" className="text-xs text-black font-medium">
              I agree to the <Link href="/privacy-policy.pdf" target="_blank" className="font-bold underline text-(--color-brand-red)">Privacy Policy</Link>
            </label>
          </div>
          <button className="bg-black text-white font-bold text-sm py-3 rounded hover:bg-(--color-brand-red) transition-colors mt-2 flex items-center justify-center gap-2">
            SUBSCRIBE <span className="text-lg text-(--color-brand-border) font-bold">→</span>
          </button>
        </form>
      </section>

    </div>
  );
}
