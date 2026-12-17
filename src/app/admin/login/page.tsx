import { redirect } from "next/navigation";
import { LogIn, ShieldCheck } from "lucide-react";
import { configured } from "@/lib/database";
import { storageReady } from "@/lib/school";
import { login, signedIn } from "../actions";

export default async function Login({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await signedIn()) redirect("/admin");
  const { error } = await searchParams;
  const accountReady = Boolean(process.env.ADMIN_PASSWORD);
  const databaseReady = await storageReady();
  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border bg-white shadow-xl shadow-emerald-950/5 md:grid-cols-2">
      <div className="flex min-h-40 flex-col justify-end bg-[linear-gradient(transparent,#022c22),url('/bg.png')] bg-cover bg-right p-7 text-white md:p-10">
        <ShieldCheck size={32} />
        <p className="mt-4 text-2xl font-bold">Portal Administrasi</p>
        <p className="mt-1 text-emerald-100">SMK Fauzaniyyah</p>
      </div>
      <form action={login} className="space-y-5 p-6 md:p-10">
        <h1 className="text-3xl font-bold tracking-tight">Login Admin</h1>
        {!accountReady || !databaseReady ? (
          <p
            role="status"
            className="rounded-xl bg-amber-50 p-4 text-amber-950"
          >
            Login belum tersedia.
            {!accountReady && " Akun admin belum dikonfigurasi."}
            {!databaseReady &&
              (configured
                ? " Database sementara tidak dapat diakses."
                : " Database belum terhubung ke aplikasi.")}
          </p>
        ) : (
          <>
            <label>
              Nama pengguna
              <input name="username" autoComplete="username" required />
            </label>
            <label>
              Kata sandi
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </label>
            {error && (
              <p role="alert" className="text-sm text-red-700">
                {error === "config"
                  ? "Akun admin belum dikonfigurasi."
                  : "Nama pengguna atau kata sandi salah."}
              </p>
            )}
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 font-semibold text-white hover:bg-emerald-800">
              Masuk <LogIn size={18} />
            </button>
          </>
        )}
      </form>
    </div>
  );
}
