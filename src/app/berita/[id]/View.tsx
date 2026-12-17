"use client";
import type { Entry } from "@/lib/school";

import { useState } from "react";
import {
  ArrowLeft,
  Calendar,
  User,
  Tag,
  Share2,
  Link2,
  MessageCircle,
  Mail,
} from "lucide-react";
import Link from "next/link";

export default function DetailBeritaPage({ article }: { article: Entry }) {
  const [copied, setCopied] = useState(false);
  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Memuat...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* HEADER GAMBAR BESAR */}
      <div className="relative w-full h-[40vh] md:h-[50vh] bg-slate-900">
        <div className="absolute inset-0">
          <img
            src={article.img}
            alt={article.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        </div>

        <div className="absolute bottom-0 w-full">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
            <Link
              href="/berita"
              className="inline-flex items-center text-emerald-400 hover:text-emerald-300 font-medium mb-6 transition-colors bg-slate-900/50 px-4 py-2 rounded-full backdrop-blur-sm text-sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Kembali ke Berita
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-emerald-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-md shadow-sm">
                {article.category}
              </span>
              <span className="flex items-center text-slate-300 text-sm font-medium">
                <Calendar className="w-4 h-4 mr-1.5" /> {article.date}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight md:leading-tight">
              {article.title}
            </h1>
          </div>
        </div>
      </div>

      {/* KONTEN ARTIKEL */}
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 p-8 md:p-12">
          {/* Info Penulis & Bagikan */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-slate-100 mb-8 gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
                <User size={24} />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">
                  Ditulis oleh
                </p>
                <p className="font-bold text-slate-800">{article.author}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-slate-500 mr-2 flex items-center">
                <Share2 className="w-4 h-4 mr-2" />{" "}
                {copied ? "Tersalin" : "Bagikan"}
              </span>
              {/* Ikon bagikan diubah menjadi Link, Pesan, dan Mail yang 100% aman dari error */}
              <button
                className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-emerald-600 hover:border-emerald-600 transition-colors"
                title="Salin Tautan"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(location.href);
                    setCopied(true);
                  } catch {
                    window.prompt("Salin tautan", location.href);
                  }
                }}
              >
                <Link2 className="w-4 h-4" />
              </button>
              <button
                className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-emerald-600 hover:border-emerald-600 transition-colors"
                title="Kirim via Chat"
                onClick={() =>
                  window.open(
                    "https://wa.me/?text=" + encodeURIComponent(location.href),
                    "_blank",
                    "noopener,noreferrer",
                  )
                }
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <button
                className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-emerald-600 hover:border-emerald-600 transition-colors"
                title="Kirim Email"
                onClick={() => {
                  location.href =
                    "mailto:?body=" + encodeURIComponent(location.href);
                }}
              >
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Paragraf Isi Berita */}
          <div className="prose prose-lg prose-slate max-w-none text-slate-700 leading-relaxed">
            {article.content
              .split("\n")
              .map((paragraf: string, idx: number) => (
                <p key={idx} className="mb-6 text-lg">
                  {paragraf}
                </p>
              ))}
          </div>

          {/* Tags Section */}
          <div className="pt-8 mt-12 border-t border-slate-100 flex flex-wrap gap-2">
            <Tag className="w-5 h-5 text-slate-400 mr-2 mt-1" />
            <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-200 cursor-pointer transition-colors">
              SMK Bisa
            </span>
            <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-200 cursor-pointer transition-colors">
              Pendidikan Vokasi
            </span>
            <span className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-200 cursor-pointer transition-colors">
              Jawa Barat
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
