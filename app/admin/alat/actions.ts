"use server";

import { supabaseRahasia } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function tambahAlat(formData: FormData) {
  const nama = String(formData.get("nama") || "").trim();
  const kategori = String(formData.get("kategori") || "kamera");
  const stok = Number(formData.get("stok") || 0);
  const keterangan = String(formData.get("keterangan") || "");
  if (!nama) return;
  await supabaseRahasia()
    .from("alat")
    .insert({ nama, kategori, stok, keterangan, aktif: true });
  revalidatePath("/admin/alat");
  revalidatePath("/alat");
}

export async function ubahAlat(formData: FormData) {
  const id = Number(formData.get("id"));
  const nama = String(formData.get("nama") || "").trim();
  const kategori = String(formData.get("kategori") || "kamera");
  const stok = Number(formData.get("stok") || 0);
  const keterangan = String(formData.get("keterangan") || "");
  await supabaseRahasia()
    .from("alat")
    .update({ nama, kategori, stok, keterangan })
    .eq("id", id);
  revalidatePath("/admin/alat");
  revalidatePath("/alat");
}

export async function toggleAktif(formData: FormData) {
  const id = Number(formData.get("id"));
  const aktif = String(formData.get("aktif")) === "true";
  await supabaseRahasia().from("alat").update({ aktif }).eq("id", id);
  revalidatePath("/admin/alat");
  revalidatePath("/alat");
}

export async function hapusAlat(formData: FormData) {
  const id = Number(formData.get("id"));
  const { data: pinjam } = await supabaseRahasia()
    .from("peminjaman_alat")
    .select("id")
    .eq("alat_id", id)
    .in("status", ["menunggu", "dipinjam"]);
  if (pinjam && pinjam.length > 0) return;
  await supabaseRahasia().from("alat").delete().eq("id", id);
  revalidatePath("/admin/alat");
  revalidatePath("/alat");
}
