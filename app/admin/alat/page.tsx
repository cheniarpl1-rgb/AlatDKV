// app/admin/alat/page.tsx - FINAL, KARTU MELAYANG / NONJOL!

import { supabaseRahasia } from "@/lib/supabase";
import { tambahAlat, ubahAlat, hapusAlat, toggleAktif } from "./actions";
import { gambarAlat, iconAlat } from "@/lib/gambar";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function KelolaAlat() {
  const { data } = await supabaseRahasia().from("alat").select("*").order("id");
  const list = data || [];
  const { data: pinjam } = await supabaseRahasia()
    .from("peminjaman_alat")
    .select("alat_id, jumlah")
    .in("status", ["menunggu", "dipinjam"]);
  const terpakaiMap: Record<number, number> = {};
  (pinjam || []).forEach((x: any) => {
    terpakaiMap[x.alat_id] = (terpakaiMap[x.alat_id] || 0) + x.jumlah;
  });
  const totalAlat = list.length;
  const totalStok = list.reduce((s: number, a: any) => s + a.stok, 0);
  const totalTerpakai = (pinjam || []).reduce(
    (s: number, x: any) => s + x.jumlah,
    0,
  );
  const totalTersedia = Math.max(0, totalStok - totalTerpakai);
  const jmlAktif = list.filter((a: any) => a.aktif).length;

  return (
    <div
      style={{
        maxWidth: 1100,
        width: "100%",
        margin: "0 auto",
        display: "grid",
        gap: 20,
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* HEADER - MELAYANG */}
      <div
        style={{
          background: "linear-gradient(135deg,#FFF7ED,#FDF2F8 55%,#EEF2FF)",
          borderRadius: 24,
          padding: "22px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 14,
          boxShadow: "0 20px 45px rgba(236,72,153,0.18)",
        }}
      >
        <div style={{ minWidth: 0 }}>
          <span
            style={{
              background: "white",
              color: "#7C3AED",
              fontSize: 11,
              fontWeight: 900,
              padding: "7px 13px",
              borderRadius: 999,
              boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
            }}
          >
            🛠 KELOLA ALAT • ADMIN
          </span>
          <h1
            style={{
              color: "#1E103A",
              fontSize: 30,
              fontWeight: 900,
              margin: "12px 0 4px",
              letterSpacing: "-0.5px",
            }}
          >
            Kelola Alat <span style={{ color: "#EC4899" }}>({totalAlat})</span>
          </h1>
          <p
            style={{
              color: "#7C6AAE",
              fontSize: 13,
              margin: 0,
              fontWeight: 600,
            }}
          >
            Tambah, ubah, aktif / nonaktif, hapus alat Lab DKV ✨
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link
            href="/admin"
            style={{
              background: "#1E103A",
              color: "white",
              padding: "11px 18px",
              borderRadius: 999,
              fontWeight: 800,
              textDecoration: "none",
              fontSize: 13,
              boxShadow: "0 10px 22px rgba(30,16,58,0.30)",
            }}
          >
            ← Permohonan
          </Link>
          <Link
            href="/alat"
            style={{
              background: "white",
              color: "#92400E",
              padding: "11px 18px",
              borderRadius: 999,
              fontWeight: 800,
              textDecoration: "none",
              fontSize: 13,
              boxShadow: "0 10px 22px rgba(245,158,11,0.20)",
            }}
          >
            🎬 Lihat Alat
          </Link>
        </div>
      </div>

      {/* STATISTIK - MELAYANG */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
          gap: 14,
          width: "100%",
        }}
      >
        {[
          [
            "🎬",
            "Jenis Alat",
            totalAlat,
            "#F5F3FF",
            "#7C3AED",
            "0 18px 35px rgba(124,58,237,0.18)",
          ],
          [
            "📦",
            "Total Stok",
            totalStok,
            "#EFF6FF",
            "#2563EB",
            "0 18px 35px rgba(37,99,235,0.18)",
          ],
          [
            "✅",
            "Tersedia",
            totalTersedia,
            "#ECFDF5",
            "#059669",
            "0 18px 35px rgba(5,150,105,0.18)",
          ],
          [
            "🔥",
            "Dipinjam",
            totalTerpakai,
            "#FFFBEB",
            "#D97706",
            "0 18px 35px rgba(217,119,6,0.18)",
          ],
        ].map(([icon, label, nilai, bg, color, shadow]) => (
          <div
            key={label as string}
            style={{
              background: "white",
              borderRadius: 20,
              padding: "18px",
              display: "flex",
              alignItems: "center",
              gap: 13,
              boxShadow: shadow as string,
              minWidth: 0,
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                width: 52,
                height: 52,
                borderRadius: 15,
                background: bg as string,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                flexShrink: 0,
                boxShadow: "0 8px 18px rgba(0,0,0,0.08)",
              }}
            >
              {icon}
            </span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 11, color: "#8B7BB8", fontWeight: 800 }}>
                {label}
              </div>
              <div
                style={{
                  fontSize: 28,
                  fontWeight: 900,
                  color: color as string,
                }}
              >
                {nilai}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ISI */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(300px,350px) minmax(0,1fr)",
          gap: 20,
          alignItems: "start",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* KIRI - FORM MELAYANG */}
        <form
          action={tambahAlat}
          style={{
            background: "linear-gradient(180deg,#FFFFFF,#FDF2F8)",
            borderRadius: 26,
            padding: 24,
            display: "grid",
            gap: 13,
            boxShadow: "0 25px 50px rgba(124,58,237,0.22)",
            position: "sticky",
            top: 16,
            width: "100%",
            boxSizing: "border-box",
            minWidth: 0,
          }}
        >
          <div>
            <b style={{ color: "#1E103A", fontSize: 19 }}>+ Tambah Alat Baru</b>
            <div style={{ color: "#8B7BB8", fontSize: 12, marginTop: 2 }}>
              Langsung muncul di /alat!
            </div>
          </div>
          <label
            style={{
              color: "#1E103A",
              fontWeight: 800,
              fontSize: 13,
              display: "grid",
              gap: 6,
            }}
          >
            🎬 Nama Alat *
            <input
              name="nama"
              placeholder="Kamera Canon EOS 2000D"
              required
              style={{
                padding: 13,
                borderRadius: 13,
                background: "white",
                color: "#1E103A",
                border: "1px solid #F3E8FF",
                fontSize: 14,
                width: "100%",
                boxSizing: "border-box",
                boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              }}
            />
          </label>
          <label
            style={{
              color: "#1E103A",
              fontWeight: 800,
              fontSize: 13,
              display: "grid",
              gap: 6,
            }}
          >
            📁 Kategori *
            <select
              name="kategori"
              style={{
                padding: 13,
                borderRadius: 13,
                background: "white",
                color: "#1E103A",
                border: "1px solid #F3E8FF",
                fontSize: 14,
                width: "100%",
                boxSizing: "border-box",
                boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              }}
            >
              <option value="kamera">📷 Kamera</option>
              <option value="pencahayaan">💡 Pencahayaan</option>
              <option value="audio">🎤 Audio</option>
              <option value="tablet">📱 Tablet</option>
              <option value="aksesoris">🎒 Aksesoris</option>
            </select>
          </label>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
          >
            <label
              style={{
                color: "#1E103A",
                fontWeight: 800,
                fontSize: 13,
                display: "grid",
                gap: 6,
                minWidth: 0,
              }}
            >
              📦 Stok *
              <input
                name="stok"
                type="number"
                min={0}
                placeholder="5"
                required
                style={{
                  padding: 13,
                  borderRadius: 13,
                  background: "white",
                  color: "#1E103A",
                  border: "1px solid #F3E8FF",
                  fontSize: 14,
                  width: "100%",
                  boxSizing: "border-box",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
                }}
              />
            </label>
            <label
              style={{
                color: "#1E103A",
                fontWeight: 800,
                fontSize: 13,
                display: "grid",
                gap: 6,
                minWidth: 0,
              }}
            >
              📝 Keterangan
              <input
                name="keterangan"
                placeholder="Isi paket..."
                style={{
                  padding: 13,
                  borderRadius: 13,
                  background: "white",
                  color: "#1E103A",
                  border: "1px solid #F3E8FF",
                  fontSize: 14,
                  width: "100%",
                  boxSizing: "border-box",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
                }}
              />
            </label>
          </div>
          <button
            style={{
              background: "linear-gradient(90deg,#F59E0B,#EC4899,#A855F7)",
              color: "white",
              padding: 14,
              borderRadius: 999,
              fontWeight: 900,
              border: "none",
              cursor: "pointer",
              fontSize: 14,
              boxShadow: "0 14px 30px rgba(236,72,153,0.45)",
            }}
          >
            Tambah Alat →
          </button>
          <p
            style={{
              color: "#A78BFA",
              fontSize: 11,
              margin: 0,
              textAlign: "center",
            }}
          >
            Otomatis AKTIF & langsung bisa dipinjam!
          </p>
        </form>

        {/* KANAN - DAFTAR */}
        <div
          style={{
            display: "grid",
            gap: 16,
            width: "100%",
            minWidth: 0,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <h2
              style={{
                color: "#1E103A",
                fontSize: 18,
                fontWeight: 900,
                margin: 0,
              }}
            >
              Daftar Alat ({totalAlat})
            </h2>
            <span
              style={{
                background: "white",
                color: "#6D28D9",
                fontSize: 12,
                fontWeight: 800,
                padding: "8px 13px",
                borderRadius: 999,
                boxShadow: "0 8px 18px rgba(0,0,0,0.08)",
              }}
            >
              ✅ {jmlAktif} Aktif
            </span>
          </div>
          {list.length === 0 ? (
            <div
              style={{
                background: "linear-gradient(180deg,#FFFFFF,#FAF7FF)",
                borderRadius: 26,
                padding: "48px 20px",
                textAlign: "center",
                boxShadow: "0 25px 50px rgba(124,58,237,0.20)",
                width: "100%",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 24,
                  background: "#FDF2F8",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 44,
                  margin: "0 auto",
                  boxShadow: "0 12px 25px rgba(236,72,153,0.20)",
                }}
              >
                🎬
              </div>
              <b
                style={{
                  color: "#1E103A",
                  fontSize: 20,
                  display: "block",
                  marginTop: 16,
                }}
              >
                Belum Ada Alat!
              </b>
              <p style={{ color: "#8B7BB8", fontSize: 13, margin: "8px 0 0" }}>
                Tambah alat pertama lewat form di kiri!
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 6,
                  marginTop: 18,
                  justifyContent: "center",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    background: "white",
                    color: "#DB2777",
                    padding: "8px 14px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 800,
                    boxShadow: "0 6px 14px rgba(0,0,0,0.07)",
                  }}
                >
                  📷 Kamera
                </span>
                <span
                  style={{
                    background: "white",
                    color: "#D97706",
                    padding: "8px 14px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 800,
                    boxShadow: "0 6px 14px rgba(0,0,0,0.07)",
                  }}
                >
                  💡 Lampu
                </span>
                <span
                  style={{
                    background: "white",
                    color: "#2563EB",
                    padding: "8px 14px",
                    borderRadius: 999,
                    fontSize: 12,
                    fontWeight: 800,
                    boxShadow: "0 6px 14px rgba(0,0,0,0.07)",
                  }}
                >
                  🎤 Mic
                </span>
              </div>
            </div>
          ) : (
            list.map((a: any) => {
              const terpakai = terpakaiMap[a.id] || 0;
              const tersedia = Math.max(0, a.stok - terpakai);
              return (
                <div
                  key={a.id}
                  style={{
                    background: "linear-gradient(180deg,#FFFFFF,#FDFBFF)",
                    borderRadius: 24,
                    padding: 20,
                    boxShadow: "0 25px 50px rgba(124,58,237,0.20)",
                    display: "grid",
                    gap: 14,
                    width: "100%",
                    boxSizing: "border-box",
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      gap: 14,
                      alignItems: "center",
                      minWidth: 0,
                    }}
                  >
                    <img
                      src={gambarAlat(a.kategori, a.nama)}
                      alt={a.nama}
                      style={{
                        width: 84,
                        height: 84,
                        objectFit: "cover",
                        borderRadius: 18,
                        flexShrink: 0,
                        boxShadow: "0 12px 25px rgba(0,0,0,0.15)",
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <b style={{ color: "#1E103A", fontSize: 17 }}>
                        {iconAlat(a.kategori, a.nama)} {a.nama}
                      </b>
                      <div
                        style={{ color: "#8B7BB8", fontSize: 12, marginTop: 4 }}
                      >
                        Stok {a.stok} • Tersedia {tersedia} • Dipinjam{" "}
                        {terpakai}
                      </div>
                      <div
                        style={{ color: "#6D28D9", fontSize: 12, marginTop: 2 }}
                      >
                        📝 {a.keterangan || "Gak ada keterangan"}
                      </div>
                    </div>
                    <span
                      style={{
                        background: a.aktif ? "#DCFCE7" : "#FEE2E2",
                        color: a.aktif ? "#14532D" : "#7F1D1D",
                        fontSize: 11,
                        fontWeight: 900,
                        padding: "7px 12px",
                        borderRadius: 999,
                        flexShrink: 0,
                        boxShadow: "0 6px 14px rgba(0,0,0,0.07)",
                      }}
                    >
                      {a.aktif ? "✅ AKTIF" : "❌ NONAKTIF"}
                    </span>
                  </div>
                  <form
                    action={ubahAlat}
                    style={{
                      display: "flex",
                      gap: 8,
                      flexWrap: "wrap",
                      background: "white",
                      borderRadius: 15,
                      padding: 12,
                      boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
                      boxSizing: "border-box",
                    }}
                  >
                    <input type="hidden" name="id" value={a.id} />
                    <input
                      name="nama"
                      defaultValue={a.nama}
                      required
                      style={{
                        flex: 2,
                        minWidth: 120,
                        padding: 11,
                        borderRadius: 11,
                        background: "#FAF7FF",
                        border: "1px solid #F3E8FF",
                        fontSize: 13,
                        color: "#1E103A",
                        boxSizing: "border-box",
                      }}
                    />
                    <select
                      name="kategori"
                      defaultValue={a.kategori}
                      style={{
                        flex: 1,
                        minWidth: 110,
                        padding: 11,
                        borderRadius: 11,
                        background: "#FAF7FF",
                        border: "1px solid #F3E8FF",
                        fontSize: 13,
                        color: "#1E103A",
                        boxSizing: "border-box",
                      }}
                    >
                      <option value="kamera">Kamera</option>
                      <option value="pencahayaan">Pencahayaan</option>
                      <option value="audio">Audio</option>
                      <option value="tablet">Tablet</option>
                      <option value="aksesoris">Aksesoris</option>
                    </select>
                    <input
                      name="stok"
                      type="number"
                      defaultValue={a.stok}
                      style={{
                        width: 65,
                        padding: 11,
                        borderRadius: 11,
                        background: "#FAF7FF",
                        border: "1px solid #F3E8FF",
                        fontSize: 13,
                        color: "#1E103A",
                        boxSizing: "border-box",
                      }}
                    />
                    <input
                      name="keterangan"
                      defaultValue={a.keterangan || ""}
                      placeholder="Keterangan"
                      style={{
                        flex: 1,
                        minWidth: 100,
                        padding: 11,
                        borderRadius: 11,
                        background: "#FAF7FF",
                        border: "1px solid #F3E8FF",
                        fontSize: 13,
                        color: "#1E103A",
                        boxSizing: "border-box",
                      }}
                    />
                    <button
                      style={{
                        background: "#2563EB",
                        color: "white",
                        padding: "11px 16px",
                        borderRadius: 999,
                        fontWeight: 800,
                        border: "none",
                        cursor: "pointer",
                        fontSize: 13,
                        boxShadow: "0 8px 18px rgba(37,99,235,0.35)",
                      }}
                    >
                      💾 Simpan
                    </button>
                  </form>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <form
                      action={toggleAktif}
                      style={{ flex: 1, minWidth: 110 }}
                    >
                      <input type="hidden" name="id" value={a.id} />
                      <input
                        type="hidden"
                        name="aktif"
                        value={String(!a.aktif)}
                      />
                      <button
                        style={{
                          width: "100%",
                          background: "white",
                          color: "#6D28D9",
                          padding: "11px",
                          borderRadius: 999,
                          fontWeight: 800,
                          border: "none",
                          cursor: "pointer",
                          fontSize: 13,
                          boxShadow: "0 8px 18px rgba(124,58,237,0.15)",
                        }}
                      >
                        {a.aktif ? "⏸ Nonaktifkan" : "▶ Aktifkan"}
                      </button>
                    </form>
                    <form action={hapusAlat} style={{ flex: 1, minWidth: 110 }}>
                      <input type="hidden" name="id" value={a.id} />
                      <button
                        style={{
                          width: "100%",
                          background: "white",
                          color: "#DC2626",
                          padding: "11px",
                          borderRadius: 999,
                          fontWeight: 800,
                          border: "none",
                          cursor: "pointer",
                          fontSize: 13,
                          boxShadow: "0 8px 18px rgba(220,38,38,0.15)",
                        }}
                      >
                        🗑 Hapus
                      </button>
                    </form>
                    <Link
                      href={`/alat/${a.id}`}
                      style={{
                        flex: 1,
                        minWidth: 110,
                        textAlign: "center",
                        background: "#1E103A",
                        color: "white",
                        padding: "11px",
                        borderRadius: 999,
                        fontWeight: 800,
                        textDecoration: "none",
                        fontSize: 13,
                        boxShadow: "0 10px 22px rgba(30,16,58,0.30)",
                      }}
                    >
                      👀 Lihat
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
