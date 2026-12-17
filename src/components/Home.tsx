"use client";

import type { Entry } from "@/lib/school";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  GraduationCap,
  Quote,
  Wrench,
  Monitor,
  Sprout,
  Scissors,
  Building,
  BookOpen,
} from "lucide-react";
import Link from "next/link";

// Konfigurasi animasi standar
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home({
  announcement,
  description,
  profile,
  teachers,
  majors,
  facilities,
  open,
}: {
  profile: Entry;
  teachers: Entry[];
  majors: Entry[];
  facilities: Entry[];
  open: boolean;
  announcement: string;
  description: string;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50">
      {/* 1. HERO SECTION */}
      <section className="relative py-12 lg:py-20 overflow-hidden bg-linear-to-br from-white via-white to-emerald-50 border-b border-emerald-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Kiri: Teks */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="max-w-2xl min-w-0"
            >
              <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm break-words max-w-full text-emerald-800 mb-6 font-medium">
                <span className="flex h-2 w-2 rounded-full bg-emerald-600 mr-2"></span>
                <span className="min-w-0 break-words">
                  {!open && announcement === "Pendaftaran PPDB Dibuka!"
                    ? "Pendaftaran PPDB ditutup"
                    : announcement}
                </span>
              </div>
              <h1 className="text-[clamp(2.15rem,4.25vw,4rem)] text-balance font-bold text-zinc-900 leading-[1.1] tracking-tight mb-6">
                Sekolah Kejuruan yang Membentuk{" "}
                <span className="text-emerald-700">Kompetensi</span>, Karakter,
                dan Masa Depan.
              </h1>
              <p className="break-words text-base md:text-lg text-zinc-600 mb-8 leading-relaxed max-w-xl">
                {description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/ppdb">
                  <Button
                    size="lg"
                    className="bg-emerald-700 hover:bg-emerald-800 text-white rounded-full px-5 sm:px-8"
                  >
                    {open ? "Daftar PPDB" : "Info PPDB"}{" "}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/jurusan">
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full px-5 sm:px-8 text-zinc-700 border-zinc-300"
                  >
                    Lihat Jurusan
                  </Button>
                </Link>
              </div>
            </motion.div>

            {/* Kanan: Komposisi Gambar */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative isolate"
            >
              <div className="absolute inset-1 rotate-3 rounded-[2rem] bg-emerald-200/70 -z-10" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-xl shadow-emerald-950/15 ring-4 ring-white">
                <img
                  src={profile.cover}
                  alt="Gerbang SMK Fauzaniyyah"
                  className="w-full aspect-[1.55] object-cover object-right"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-emerald-950/95 to-transparent px-6 pb-5 pt-14 text-white font-semibold">
                  <GraduationCap size={26} /> SMK Fauzaniyyah
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PROFIL INSTITUSI */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-zinc-900 mb-4">
              Profil Institusi
            </h2>
            <p className="text-zinc-600 max-w-2xl">
              Mengenal lebih dekat visi, misi, dan pimpinan yang membawa SMK
              Fauzaniyyah menjadi pelopor pendidikan kejuruan.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card Kepala Sekolah */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden mb-4 bg-zinc-200">
                <img
                  src={profile.image}
                  alt="Kepala Sekolah"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-bold text-lg text-zinc-900">
                {profile.principal}
              </h3>
              <p className="text-sm text-emerald-700 mb-6">Kepala Sekolah</p>
              <Quote className="h-8 w-8 text-zinc-200 mb-2" />
              <p className="text-sm text-zinc-600 italic">“{profile.quote}”</p>
            </motion.div>

            {/* Card Sejarah */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-100"
            >
              <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center mb-6">
                <Building className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-xl text-zinc-900 mb-4">
                Sejarah Singkat
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {profile.history}
              </p>
            </motion.div>

            {/* Card Visi Misi */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-emerald-800 p-8 rounded-3xl shadow-sm text-white"
            >
              <div className="w-12 h-12 bg-emerald-700 text-white rounded-xl flex items-center justify-center mb-6">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-xl mb-4">Visi & Misi</h3>
              <ul className="space-y-3 text-sm text-emerald-50">
                {[profile.vision, ...profile.mission.split("\n")].map(
                  (line, i) => (
                    <li key={i}>• {line}</li>
                  ),
                )}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. PROGRAM KEAHLIAN */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="max-w-2xl min-w-0"
            >
              <h2 className="text-3xl font-bold text-zinc-900 mb-4">
                Program Keahlian
              </h2>
              <p className="text-zinc-600">
                Pilihan jurusan berakreditasi yang dirancang bersama mitra
                industri untuk menjamin keterserapan kerja lulusan.
              </p>
            </motion.div>
            <Link
              href="/jurusan"
              className="text-emerald-700 font-medium hover:text-emerald-800 flex items-center mt-4 md:mt-0"
            >
              Lihat Semua Jurusan <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {majors.map((item, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { delay: index * 0.1 },
                  },
                }}
                className="group bg-white rounded-3xl border border-zinc-200 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="h-48 overflow-hidden bg-zinc-200">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center text-zinc-700 mb-4">
                    {
                      [
                        <Scissors key="a" />,
                        <Wrench key="b" />,
                        <Monitor key="c" />,
                        <Sprout key="d" />,
                      ][index % 4]
                    }
                  </div>
                  <h3 className="font-bold text-lg text-zinc-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 mb-4 line-clamp-3">
                    {item.summary}
                  </p>
                  <Link
                    href={`/jurusan/${item.id}`}
                    className="text-sm font-medium text-emerald-700 hover:text-emerald-800 flex items-center"
                  >
                    Pelajari <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FASILITAS (Layout Berbeda) */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-12 max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-zinc-900 mb-4">
              Fasilitas Berstandar Industri
            </h2>
            <p className="text-zinc-600">
              Infrastruktur pendukung pembelajaran dirancang sedemikian rupa
              untuk mensimulasikan lingkungan kerja profesional yang
              sesungguhnya.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {facilities.map((item) => (
              <article
                key={item.id}
                className="relative flex min-h-72 flex-col justify-end overflow-hidden rounded-3xl bg-emerald-900 p-7 text-white"
              >
                {item.img ? (
                  <img
                    alt=""
                    src={item.img}
                    className="absolute inset-0 h-full w-full object-cover opacity-75"
                  />
                ) : (
                  <BookOpen className="mb-auto" size={40} />
                )}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
                <h3 className="relative text-2xl font-bold">{item.title}</h3>
                <p className="relative mt-2">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GURU & PENDIDIK */}
      <section className="py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-zinc-900 mb-12">
            Tenaga Pendidik Profesional
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {teachers.map((guru, idx) => (
              <div
                key={idx}
                className="bg-zinc-50 rounded-3xl p-6 border border-zinc-100 flex flex-col items-center"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mb-4 bg-zinc-200">
                  <img
                    src={guru.image}
                    alt={guru.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-bold text-zinc-900 text-sm mb-1">
                  {guru.name}
                </h3>
                <p className="text-xs text-zinc-500">{guru.role}</p>
              </div>
            ))}
            {/* Tombol Lihat Semua */}
            <Link
              href="/guru"
              className="bg-white rounded-3xl p-6 border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center hover:border-emerald-500 hover:bg-emerald-50 transition-colors cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <ArrowRight className="h-5 w-5" />
              </div>
              <span className="text-sm font-bold text-zinc-900 group-hover:text-emerald-700">
                Lihat Semua
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION (CTA) */}
      <section className="pb-24 pt-10 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-emerald-800 rounded-[2.5rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
            {/* Dekorasi Latar */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-700 rounded-full blur-3xl opacity-50"></div>

            <div className="max-w-2xl relative z-10 text-center md:text-left mb-8 md:mb-0">
              <div className="inline-flex items-center rounded-full bg-emerald-700/50 text-emerald-100 px-3 py-1 text-sm font-medium mb-6">
                <Building className="h-4 w-4 mr-2" /> Informasi PPDB
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
                Mari Bergabung Bersama Kami Membangun Masa Depan Gemilang.
              </h2>
              <p className="text-emerald-100 text-lg">
                Lihat syarat pendaftaran dan pilih program keahlian yang sesuai
                dengan minatmu.
              </p>
            </div>

            <div className="relative z-10 w-full md:w-auto flex justify-center">
              <Link href="/ppdb">
                <Button
                  size="lg"
                  className="bg-white text-emerald-900 hover:bg-zinc-100 rounded-full px-5 sm:px-8 py-6 text-lg font-bold shadow-xl"
                >
                  Masuk Portal PPDB
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
