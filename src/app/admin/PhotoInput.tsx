"use client";

export default function PhotoInput({ name }: { name: string }) {
  return (
    <input
      type="file"
      name={name}
      accept=".jpg,.jpeg,.png"
      onChange={(event) => {
        const input = event.currentTarget;
        input.setCustomValidity(
          (input.files?.[0]?.size ?? 0) > 2097152
            ? "Pilih foto berukuran maksimal 2 MB."
            : "",
        );
      }}
    />
  );
}
