import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "Admin | SMK Fauzaniyyah",
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-linear-to-br from-emerald-50 via-white to-zinc-100 text-zinc-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-emerald-900 font-bold tracking-tight"
          >
            <Image src="/logo.png" alt="" width={36} height={36} /> SMK
            Fauzaniyyah
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1 text-sm text-emerald-800 hover:underline"
          >
            Lihat situs <ArrowUpRight size={16} />
          </Link>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-16 [&_label]:block [&_label]:font-medium [&_label]:text-sm [&_input]:mt-2 [&_textarea]:mt-2 [&_input]:w-full [&_textarea]:w-full [&_input]:rounded-xl [&_textarea]:rounded-xl [&_input]:border [&_textarea]:border [&_input]:p-3 [&_textarea]:p-3 [&_input]:outline-emerald-700 [&_textarea]:outline-emerald-700 [&_button]:cursor-pointer">
        {children}
      </div>
    </div>
  );
}
