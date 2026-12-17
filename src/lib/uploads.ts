import "server-only";

export async function upload(file: FormDataEntryValue | null, pdf = false) {
  if (!(file instanceof File) || !file.size || file.size > 2 * 1024 * 1024)
    return null;
  const data = Buffer.from(await file.arrayBuffer());
  const mime =
    data.subarray(0, 8).toString("hex") === "89504e470d0a1a0a"
      ? "image/png"
      : data.subarray(0, 3).toString("hex") === "ffd8ff"
        ? "image/jpeg"
        : pdf && data.subarray(0, 5).toString() === "%PDF-"
          ? "application/pdf"
          : null;
  if (!mime) return null;
  return { mime, data };
}
