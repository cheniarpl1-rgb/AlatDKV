"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

type Pengajuan = {
  id: number;
  nama: string;
  kelas: string;
  alat: string;
  tanggal: string;
  tanggal_kembali?: string;
  keperluan?: string;
  status: string;
};

export default function CekPage() {
  const [nama, setNama] = useState("");
  const [hasil, setHasil] = useState<Pengajuan[]>([]);
  const [sudahCek, setSudahCek] = useState(false);
  const [loading, setLoading] = useState(false);

  const cek = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim()) return;
    setLoading(true);
    setSudahCek(true);
    // Cari nama mirip-mirip, nggak harus persis kapitalnya
    const { data } = await supabase
      .from("peminjaman")
      .select("*")
      .ilike("nama", `%${nama.trim()}%`)
      .order("id", { ascending: false });
    setHasil((data as Pengajuan[]) || []);
    setLoading(false);
  };

  const warnaStatus = (s: string) => {
    if (s === "Menunggu")
      return {
        bg: "#FFFBEB",
        color: "#92400E",
        border: "#FDE68A",
        teks: "⏳ Menunggu - Sabar ya, admin lagi cek!",
      };
    if (s === "Di-ACC")
      return {
        bg: "#ECFDF5",
        color: "#047857",
        border: "#A7F3D0",
        teks: "✅ Di-ACC - Boleh diambil di Lab DKV!",
      };
    if (s === "Dipinjam")
      return {
        bg: "#EFF6FF",
        color: "#1D4ED8",
        border: "#BFDBFE",
        teks: "📦 Sedang Dipinjam - Jangan lupa balikin tepat waktu!",
      };
    if (s === "Dikembalikan")
      return {
        bg: "#ECFDF5",
        color: "#047857",
        border: "#A7F3D0",
        teks: "✅ Sudah Dikembalikan - Makasih!",
      };
    if (s === "Ditolak")
      return {
        bg: "#FEF2F2",
        color: "#DC2626",
        border: "#FECACA",
        teks: "❌ Ditolak - Coba ajukan alat / tanggal lain!",
      };
    return { bg: "#F3F4F6", color: "#374151", border: "#E5E7EB", teks: s };
  };

  return (
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "6px 16px 16px" }}>
      {/* HERO - SAMA PERSIS KAYAK SCREENSHOT */}
      <div
        style={{
          display: "flex",
          gap: 18,
          alignItems: "center",
          flexWrap: "wrap",
          padding: "8px 4px 12px",
        }}
      >
        <div style={{ flex: 1, minWidth: 260 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "white",
              color: "#374151",
              padding: "5px 10px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 800,
              border: "1px solid #E5E7EB",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#059669",
              }}
            />
            CEK STATUS • REALTIME
          </div>
          <h1
            style={{
              margin: "8px 0 4px",
              fontSize: 36,
              lineHeight: 1,
              fontWeight: 900,
              letterSpacing: "-1.5px",
              color: "#1F2937",
            }}
          >
            Cek Status,
            <br />
            <span
              style={{
                background: "linear-gradient(90deg, #F97316, #059669)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Pinjamanmu
            </span>
          </h1>
          <p
            style={{
              margin: 0,
              color: "#4B5563",
              fontSize: 13,
              lineHeight: 1.5,
            }}
          >
            Masukin nama kamu, langsung keliatan udah di-ACC / belum!
          </p>
        </div>
        <div
          style={{
            width: 330,
            maxWidth: "100%",
            background: "white",
            borderRadius: 14,
            border: "1px solid #E5E7EB",
            padding: "12px 14px",
            boxShadow: "0 6px 16px rgba(0,0,0,.05)",
            display: "flex",
            gap: 14,
            alignItems: "center",
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 900, fontSize: 13, color: "#1F2937" }}>
              Statusnya apa aja? 🔍
            </div>
            <div
              style={{
                fontSize: 12,
                color: "#6B7280",
                lineHeight: 1.5,
                marginTop: 3,
              }}
            >
              ⏳ <b style={{ color: "#92400E" }}>Menunggu</b> • ✅{" "}
              <b style={{ color: "#047857" }}>Di-ACC</b> • ❌{" "}
              <b style={{ color: "#DC2626" }}>Ditolak</b>
            </div>
          </div>
          <span style={{ fontSize: 22 }}>🔍</span>
        </div>
      </div>

      {/* FORM CARI */}
      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          background: "white",
          borderRadius: 18,
          border: "1px solid #E5E7EB",
          boxShadow: "0 10px 24px rgba(0,0,0,.07)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            background: "linear-gradient(90deg, #FFF7ED, #ECFDF5)",
            padding: "12px 16px",
            borderBottom: "1px solid #E5E7EB",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontWeight: 900, fontSize: 14, color: "#1F2937" }}>
            🔍 Cari Pengajuanmu
          </div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 900,
              background: "white",
              border: "1px solid #E5E7EB",
              padding: "4px 10px",
              borderRadius: 999,
              color: "#374151",
            }}
          >
            {sudahCek ? `${hasil.length} ketemu` : "Belum dicek"}
          </span>
        </div>
        <form
          onSubmit={cek}
          style={{
            padding: "14px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Ketik nama kamu... contoh: Chenia"
              style={{
                flex: 1,
                minWidth: 200,
                padding: "10px 14px",
                borderRadius: 999,
                border: "1px solid #E5E7EB",
                outline: "none",
                fontSize: 13,
                background: "#F9FAFB",
                color: "#1F2937",
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading ? "#9CA3AF" : "#F97316",
                color: "white",
                border: "none",
                padding: "10px 22px",
                borderRadius: 999,
                fontWeight: 900,
                fontSize: 13,
                cursor: "pointer",
                boxShadow: "0 5px 12px rgba(249,115,22,.30)",
              }}
            >
              {loading ? "Nyari..." : "Cek →"}
            </button>
          </div>

          {!sudahCek ? (
            <div
              style={{
                background: "#F9FAFB",
                border: "1px solid #E5E7EB",
                borderRadius: 10,
                padding: "14px",
                textAlign: "center",
                fontSize: 12,
                color: "#6B7280",
                lineHeight: 1.6,
              }}
            >
              Ketik namamu di atas, terus pencet{" "}
              <b style={{ color: "#1F2937" }}>Cek →</b>
              <br />
              Belum ajukan?{" "}
              <a href="/alat" style={{ color: "#F97316", fontWeight: 800 }}>
                Lihat alat dulu →
              </a>
            </div>
          ) : hasil.length === 0 ? (
            <div
              style={{
                background: "#FFFBEB",
                border: "1px solid #FDE68A",
                borderRadius: 10,
                padding: "14px",
                textAlign: "center",
                fontSize: 12,
                color: "#92400E",
                lineHeight: 1.6,
              }}
            >
              😅 Nggak ketemu pengajuan atas nama <b>{nama}</b>.<br />
              Coba cek lagi ejaan namanya, atau{" "}
              <a href="/ajukan" style={{ color: "#F97316", fontWeight: 800 }}>
                ajukan dulu →
              </a>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {hasil.map((p) => {
                const w = warnaStatus(p.status);
                return (
                  <div
                    key={p.id}
                    style={{
                      border: "1px solid #E5E7EB",
                      borderRadius: 14,
                      padding: "12px 14px",
                      background: "white",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 8,
                        flexWrap: "wrap",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          fontWeight: 900,
                          fontSize: 14,
                          color: "#1F2937",
                        }}
                      >
                        🎬 {p.alat}
                      </div>
                      <span
                        style={{
                          background: w.bg,
                          color: w.color,
                          border: `1px solid ${w.border}`,
                          fontSize: 11,
                          fontWeight: 900,
                          padding: "4px 10px",
                          borderRadius: 999,
                        }}
                      >
                        {p.status}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "#4B5563",
                        marginTop: 6,
                        lineHeight: 1.6,
                      }}
                    >
                      <div>
                        👤 {p.nama} • 🏫 {p.kelas}
                      </div>
                      <div>
                        📅 {p.tanggal}
                        {p.tanggal_kembali ? ` → ${p.tanggal_kembali}` : ""}
                      </div>
                      {p.keperluan && <div>📝 {p.keperluan}</div>}
                    </div>
                    <div
                      style={{
                        background: w.bg,
                        border: `1px solid ${w.border}`,
                        borderRadius: 10,
                        padding: "8px 12px",
                        fontSize: 12,
                        fontWeight: 800,
                        color: w.color,
                        marginTop: 8,
                      }}
                    >
                      {w.teks}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
