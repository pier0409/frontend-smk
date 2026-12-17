"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { query, schema, saveSetting, configured } from "@/lib/database";
import { storageReady } from "@/lib/school";
import { saveHome } from "@/lib/home";

const lifetime = 8 * 3600;
const digest = (value: string) => createHash("sha256").update(value).digest();
const field = (form: FormData, key: string) => String(form.get(key) ?? "");

export async function signedIn() {
  const token = (await cookies()).get("school_session")?.value;
  const password = process.env.ADMIN_PASSWORD;
  if (!token || !password || !configured) return false;
  try {
    const [row] = await query<{ value: string }>(
      `SELECT value FROM ${schema}.settings WHERE name='session'`,
    );
    if (!row) return false;
    const session = JSON.parse(row.value);
    return (
      session.until > Date.now() &&
      session.hash === digest(token + password).toString("hex")
    );
  } catch {
    return false;
  }
}

export async function login(form: FormData) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || !(await storageReady()))
    redirect("/admin/login?error=config");
  if (
    field(form, "username").trim() !== "admin" ||
    !timingSafeEqual(digest(field(form, "password")), digest(password))
  ) {
    redirect("/admin/login?error=invalid");
  }
  const token = randomBytes(32).toString("hex");
  await saveSetting("session", {
    hash: digest(token + password).toString("hex"),
    until: Date.now() + lifetime * 1000,
  });
  (await cookies()).set("school_session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: lifetime,
    path: "/admin",
  });
  redirect("/admin");
}

export async function logout() {
  if (await signedIn())
    await query(`DELETE FROM ${schema}.settings WHERE name='session'`);
  (await cookies()).set("school_session", "", { path: "/admin", maxAge: 0 });
  redirect("/admin/login");
}

export async function publish(form: FormData) {
  if (!(await signedIn())) redirect("/admin/login");
  const announcement = field(form, "announcement").trim();
  const description = field(form, "description").trim();
  if (
    !announcement ||
    announcement.length > 60 ||
    !description ||
    description.length > 300
  ) {
    redirect("/admin?error=invalid");
  }
  await saveHome({ announcement, description });
  revalidatePath("/");
  redirect("/admin?saved=1#editor");
}
