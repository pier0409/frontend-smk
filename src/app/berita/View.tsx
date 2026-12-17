"use client";
import type { Entry } from "@/lib/school";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Newspaper, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function BeritaPage({ rows }: { rows: Entry[] }) {
  const categories = ["Semua", ...new Set(rows.map((r) => r.category))];
  const newsData = rows;
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredNews =
    activeCategory === "Semua"
      ? newsData
      : newsData.filter((item) => item.category === activeCategory);

  const featuredArticle =
    activeCategory === "Semua"
      ? newsData.find((item) => item.featured === "Ya")
      : null;
  const regularArticles =
    activeCategory === "Semua"
      ? newsData.filter((item) => item.id !== featuredArticle?.id)
      : filteredNews;

  return (
    <div className="min-h-screen bg-slate-50 py-20 relative">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center px-4 py-1.5 mb-4 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-sm font-bold tracking-wide uppercase">
            <Newspaper className="w-4 h-4 mr-2" />
            Pusat Informasi
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Berita & Artikel Terkini
          </h1>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/30 scale-105"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {featuredArticle && (
              <div className="mb-12">
                <Link
                  href={`/berita/${featuredArticle.id}`}
                  className="block group"
                >
                  <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-200 flex flex-col lg:flex-row hover:shadow-xl transition-all duration-300">
                    <div className="lg:w-1/2 h-64 lg:h-auto overflow-hidden">
                      <img
                        src={featuredArticle.img}
                        alt={featuredArticle.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                      <span className="text-emerald-600 font-bold mb-4 block">
                        {featuredArticle.category}
                      </span>
                      <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
                        {featuredArticle.title}
                      </h2>
                      <p className="text-slate-600 mb-8">
                        {featuredArticle.excerpt}
                      </p>
                      <span className="text-emerald-600 font-bold flex items-center">
                        Baca Selengkapnya{" "}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularArticles.map((item) => (
                <Link
                  href={`/berita/${item.id}`}
                  key={item.id}
                  className="block group"
                >
                  <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 hover:shadow-xl transition-all duration-300 h-full">
                    <div className="h-56 overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-emerald-600 text-[10px] font-bold uppercase mb-2">
                        {item.category}
                      </p>
                      <h3 className="text-lg font-bold text-slate-900 mb-3">
                        {item.title}
                      </h3>
                      <p className="text-slate-600 text-sm">{item.excerpt}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
