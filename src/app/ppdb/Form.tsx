"use client";
import { useState } from "react";
import Link from "next/link";
import { applicantFields, documents, maxTotalBytes } from "@/lib/admissions";
import { register } from "./register";

export default function Form({
  majors,
}: {
  majors: { title: string; id: string }[];
}) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState("");
  if (receipt)
    return (
      <div role="status" className="rounded-2xl bg-emerald-900 p-8 text-white">
        <h2 className="text-xl font-bold">Pendaftaran berhasil dikirim</h2>
        <p className="mt-3">
          Simpan nomor pendaftaran <strong>{receipt}</strong> untuk menghubungi
          panitia. Hasil seleksi akan dikonfirmasi oleh sekolah.
        </p>
      </div>
    );
  return (
    <form
      className="grid gap-5 rounded-3xl border bg-white p-5 sm:grid-cols-2 sm:p-9 [&_input]:mt-2 [&_select]:mt-2 [&_input]:rounded-lg [&_select]:rounded-lg [&_input]:border [&_select]:border [&_input]:p-3 [&_select]:p-3"
      onSubmit={async (e) => {
        e.preventDefault();
        if (pending) return;
        setPending(true);
        setMessage("");
        try {
          const data = new FormData(e.currentTarget);
          let total = 0;
          for (const value of data.values())
            if (value instanceof File) total += value.size;
          if (total > maxTotalBytes) {
            setMessage(
              "Ukuran total dokumen maksimal 4 MB. Perkecil berkas lalu coba lagi.",
            );
            return;
          }
          const result = await register(data);
          if (result.receipt) {
            setReceipt(result.receipt);
            window.scrollTo(0, 0);
          } else setMessage(result.error ?? "Gagal mengirim.");
        } catch {
          setMessage("Pengiriman gagal. Periksa koneksi dan coba kembali.");
        } finally {
          setPending(false);
        }
      }}
    >
      {Object.entries(applicantFields).map(([key, label]) => (
        <label key={key} className="min-w-0 text-sm font-medium">
          {label}
          {key === "second" ? " (opsional)" : ""}
          {key === "first" || key === "second" ? (
            <select className="w-full" name={key} required={key === "first"}>
              <option value="">Pilih jurusan</option>
              {majors.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>
          ) : (
            <input
              className="w-full"
              name={key}
              type={
                key === "birthday" ? "date" : key === "phone" ? "tel" : "text"
              }
              maxLength={200}
              required
              pattern={
                key === "nisn"
                  ? "[0-9]{10}"
                  : key === "nik"
                    ? "[0-9]{16}"
                    : key === "phone"
                      ? "[+]?[0-9]{8,15}"
                      : undefined
              }
            />
          )}
        </label>
      ))}
      <div className="sm:col-span-2 border-t pt-6">
        <h2 className="text-lg font-bold">Dokumen pendukung</h2>
        <p className="text-sm text-zinc-600">
          JPG, PNG atau PDF, maksimal 2 MB per berkas dan 4 MB untuk semua
          dokumen. Pas foto harus JPG atau PNG.
        </p>
      </div>
      {Object.entries(documents).map(([key, label]) => (
        <label className="min-w-0 text-sm font-medium" key={key}>
          {label}
          <input
            type="file"
            className="w-full file:font-semibold file:text-emerald-800"
            name={key}
            accept={
              key === "photo" ? ".jpg,.jpeg,.png" : ".jpg,.jpeg,.png,.pdf"
            }
            required
            onChange={(e) =>
              e.target.setCustomValidity(
                (e.target.files?.[0]?.size ?? 0) > 2097152
                  ? "Ukuran berkas melebihi 2 MB"
                  : "",
              )
            }
          />
        </label>
      ))}
      <label className="sm:col-span-2 text-sm">
        <input type="checkbox" required name="consent" /> Saya telah memperoleh
        izin orang tua atau wali dan menyetujui{" "}
        <Link className="underline" href="/kebijakan-privasi" target="_blank">
          kebijakan privasi
        </Link>
        .
      </label>
      {message && (
        <p role="alert" className="sm:col-span-2 text-red-700">
          {message}
        </p>
      )}
      <button
        disabled={pending}
        className="rounded-xl bg-emerald-700 p-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 sm:col-span-2"
      >
        {pending ? "Mengirim…" : "Kirim pendaftaran"}
      </button>
    </form>
  );
}
