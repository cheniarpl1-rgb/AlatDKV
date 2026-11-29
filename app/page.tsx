"use client";

import Link from "next/link";

const ALAT = [
  {
    id: "canon-2000d",
    nama: "Kamera 2000D",
    kat: "Kamera",
    desc: "DSLR • 24.1 MP • Full HD",
    img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80",
    stok: 5,
  },
  {
    id: "a6400",
    nama: "Kamera A6400",
    kat: "Kamera",
    desc: "Mirrorless • 4K • AF Cepat",
    img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80",
    stok: 3,
  },
  {
    id: "led-panel",
    nama: "Lampu LED Panel 2x",
    kat: "Pencahayaan",
    desc: "LED Panel • + Tripod",
    img: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    stok: 8,
  },
  {
    id: "ring-light",
    nama: "Ring Light 18 inch",
    kat: "Pencahayaan",
    desc: "Siap Pakai • Lab DKV",
    img: "https://www.hypop.com.au/cdn/shop/products/19-portable-led-beauty-ring-light-sephora-6_b3965a02-9f2f-4693-ad2f-2b5718d19d15.jpg?v=1704494001&width=732",
    stok: 6,
  },
  {
    id: "rode-go",
    nama: "Mikrofon Wireless GO",
    kat: "Audio",
    desc: "Jernih • Plug & Play",
    img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&q=80",
    stok: 4,
  },
  {
    id: "boya-m1",
    nama: "Mikrofon M1",
    kat: "Audio",
    desc: "Jernih • Plug & Play",
    img: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&q=80",
    stok: 10,
  },
  {
    id: "intuos-s",
    nama: "Tablet Intuos S",
    kat: "Tablet",
    desc: "Gambar Digital • Pen",
    img: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=800&q=80",
    stok: 5,
  },
  {
    id: "tripod",
    nama: "Tripod",
    kat: "Aksesoris",
    desc: "Siap Pakai • Lab DKV",
    img: "https://otnlife.com/wp-content/uploads/2021/11/lukas-vanatko-4LFdfif3FvE-unsplash-1280x720.jpg",
    stok: 7,
  },
];

export default function Beranda() {
  const tampil = ALAT.slice(0, 8);
  return (
    <div
      style={{
        maxWidth: 1120,
        margin: "0 auto",
        padding: "6px 16px 24px",
        overflow: "hidden",
        fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
      }}
    >
      <div style={{ textAlign: "center", marginTop: 12 }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "white",
            color: "#374151",
            padding: "7px 16px",
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 800,
            border: "1px solid #E5E7EB",
            boxShadow: "0 4px 12px rgba(0,0,0,.06)",
          }}
        >
          <span
            style={{
              background: "#1F2937",
              color: "white",
              padding: "3px 9px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: "0.5px",
            }}
          >
            ALATDKV
          </span>
          <span
            style={{ color: "#F97316", letterSpacing: "1.5px", fontSize: 11 }}
          >
            PORTAL RESMI
          </span>
          <span style={{ letterSpacing: "0.5px" }}>PINJAM ALAT LAB DKV</span>
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#059669",
            }}
          />
        </span>
      </div>

      <div
        style={{
          textAlign: "center",
          padding: "22px 0 10px",
          position: "relative",
          maxWidth: 820,
          margin: "0 auto",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 18,
            left: "2%",
            background: "#FEF3C7",
            border: "1px solid #FDE68A",
            color: "#92400E",
            padding: "6px 12px",
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 900,
            transform: "rotate(-4deg)",
            boxShadow: "0 4px 10px rgba(251,191,36,.25)",
            zIndex: 2,
          }}
        >
          30 DETIK DOANG!
        </span>
        <span
          style={{
            position: "absolute",
            top: 52,
            right: "3%",
            background: "#1F2937",
            color: "white",
            padding: "6px 11px",
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 900,
            transform: "rotate(3deg)",
            boxShadow: "0 4px 10px rgba(0,0,0,.20)",
            zIndex: 2,
          }}
        >
          LAB DKV
        </span>
        <div
          style={{
            fontSize: 12,
            fontWeight: 900,
            letterSpacing: "4px",
            color: "#F97316",
          }}
        >
          SELAMAT DATANG DI
        </div>
        <div style={{ lineHeight: 0.9, marginTop: 8 }}>
          <span
            style={{
              fontSize: 56,
              fontWeight: 900,
              letterSpacing: "-2.5px",
              color: "#1F2937",
            }}
          >
            Pinjam
          </span>
        </div>
        <div
          style={{
            lineHeight: 0.95,
            marginTop: 2,
            position: "relative",
            display: "inline-block",
          }}
        >
          <span
            style={{
              fontSize: 84,
              fontWeight: 900,
              letterSpacing: "-3.5px",
              background: "linear-gradient(90deg, #F97316, #059669)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Alat DKV,
          </span>
          <div
            style={{
              height: 6,
              background: "#FDE68A",
              borderRadius: 999,
              margin: "4px 40px 0",
            }}
          />
        </div>
        <div style={{ marginTop: 10, position: "relative", zIndex: 1 }}>
          <span
            style={{
              display: "inline-block",
              background: "white",
              borderRadius: 999,
              border: "1px solid #E5E7EB",
              boxShadow: "0 14px 28px rgba(0,0,0,.12)",
              padding: "12px 32px",
              transform: "rotate(-0.8deg)",
            }}
          >
            <span
              style={{
                fontSize: 56,
                lineHeight: 1,
                fontWeight: 900,
                letterSpacing: "-2px",
                color: "#1F2937",
              }}
            >
              Gak Pake{" "}
              <span
                style={{
                  background: "#FEF3C7",
                  padding: "0 10px",
                  borderRadius: 12,
                }}
              >
                Ribet.
              </span>
            </span>
          </span>
        </div>
        <p
          style={{
            margin: "20px 0 4px",
            fontSize: 17,
            fontWeight: 700,
            color: "#4B5563",
            lineHeight: 1.6,
          }}
        >
          Cari, pilih, ajukan - beres dalam{" "}
          <span
            style={{
              color: "#F97316",
              fontWeight: 900,
              background: "#FFF7ED",
              padding: "3px 10px",
              borderRadius: 999,
              border: "1px solid #FED7AA",
            }}
          >
            30 detik.
          </span>
        </p>
        <p
          style={{
            margin: 0,
            fontSize: 17,
            fontWeight: 700,
            color: "#4B5563",
            lineHeight: 1.6,
          }}
        >
          Stok realtime,{" "}
          <span
            style={{
              color: "#059669",
              fontWeight: 900,
              background: "#ECFDF5",
              padding: "3px 10px",
              borderRadius: 999,
              border: "1px solid #A7F3D0",
            }}
          >
            tanpa antri ke lab.
          </span>
        </p>
        <div
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 22,
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/alat"
            style={{
              background: "#1F2937",
              color: "white",
              padding: "15px 30px",
              borderRadius: 999,
              fontWeight: 900,
              fontSize: 15,
              textDecoration: "none",
              boxShadow: "0 10px 20px rgba(0,0,0,.22)",
              transform: "rotate(-0.5deg)",
            }}
          >
            Lihat Semua Alat
          </Link>
          <Link
            href="/cek"
            style={{
              background: "white",
              color: "#1F2937",
              padding: "12px 22px",
              borderRadius: 999,
              fontWeight: 800,
              fontSize: 13,
              textDecoration: "none",
              border: "1px solid #E5E7EB",
              boxShadow: "0 4px 10px rgba(0,0,0,.06)",
              transform: "rotate(0.6deg)",
            }}
          >
            Cek Status
          </Link>
        </div>
        <div
          style={{
            display: "flex",
            gap: 8,
            justifyContent: "center",
            marginTop: 18,
            flexWrap: "wrap",
            alignItems: "flex-start",
          }}
        >
          <span
            style={{
              background: "white",
              color: "#374151",
              border: "1px solid #E5E7EB",
              padding: "8px 14px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              boxShadow: "0 3px 8px rgba(0,0,0,.04)",
              transform: "translateY(4px) rotate(-1deg)",
            }}
          >
            Maks 2 aktif / orang
          </span>
          <span
            style={{
              background: "white",
              color: "#374151",
              border: "1px solid #E5E7EB",
              padding: "8px 14px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              boxShadow: "0 3px 8px rgba(0,0,0,.04)",
              transform: "translateY(-3px) rotate(0.5deg)",
            }}
          >
            Maks 3 hari pinjam
          </span>
          <span
            style={{
              background: "white",
              color: "#374151",
              border: "1px solid #E5E7EB",
              padding: "8px 14px",
              borderRadius: 999,
              fontSize: 12,
              fontWeight: 700,
              boxShadow: "0 3px 8px rgba(0,0,0,.04)",
              transform: "translateY(4px) rotate(1deg)",
            }}
          >
            Libur Sabtu / Minggu
          </span>
        </div>
      </div>

      {/* DAFTAR ALAT - TANPA KOTAK GEDE, CUMA KOTAK ALATNYA */}
      <div style={{ marginTop: 30 }}>
        <div style={{ padding: "4px 0 0" }}>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: "3px",
                color: "#F97316",
              }}
            >
              DAFTAR ALAT
            </div>
            <h2
              style={{
                margin: "8px 0 0",
                fontSize: 30,
                fontWeight: 900,
                color: "#1F2937",
                letterSpacing: "-1px",
              }}
            >
              Alat Tersedia,{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #F97316, #059669)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Siap Dipinjam
              </span>
            </h2>
            <p style={{ margin: "8px 0 0", fontSize: 14, color: "#6B7280" }}>
              Stok realtime dari lab. Klik alat untuk lihat detail & ajukan.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 14,
              marginTop: 20,
            }}
          >
            {tampil.map((a) => (
              <Link
                key={a.id}
                href={`/alat/${a.id}`}
                style={{ textDecoration: "none" }}
              >
                <div
                  style={{
                    background: "white",
                    borderRadius: 20,
                    border: "1px solid #E5E7EB",
                    overflow: "hidden",
                    boxShadow: "0 14px 24px rgba(0,0,0,.08)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ height: 170, overflow: "hidden" }}>
                    <img
                      src={a.img}
                      alt={a.nama}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                  <div style={{ padding: "14px 14px 16px" }}>
                    <div
                      style={{
                        fontWeight: 900,
                        fontSize: 17,
                        color: "#1F2937",
                      }}
                    >
                      {a.nama}
                    </div>
                    <div
                      style={{ fontSize: 12, color: "#78716C", marginTop: 4 }}
                    >
                      {a.desc}
                    </div>
                    <div
                      style={{
                        display: "inline-block",
                        marginTop: 12,
                        background: a.stok > 0 ? "#059669" : "#DC2626",
                        color: "white",
                        padding: "5px 12px",
                        borderRadius: 999,
                        fontSize: 11,
                        fontWeight: 900,
                      }}
                    >
                      {a.stok > 0 ? `Stok: ${a.stok}` : "Habis"}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 20 }}>
            <Link
              href="/alat"
              style={{
                background: "#1F2937",
                color: "white",
                padding: "12px 22px",
                borderRadius: 999,
                fontWeight: 900,
                fontSize: 13,
                textDecoration: "none",
                display: "inline-block",
              }}
            >
              Lihat Semua Alat →
            </Link>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 30,
          background: "white",
          borderRadius: 24,
          border: "1px solid #E5E7EB",
          boxShadow: "0 20px 40px rgba(0,0,0,.10)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: 6,
            background: "linear-gradient(90deg, #F97316, #EAB308, #059669)",
          }}
        />
        <div style={{ padding: "22px 20px 24px", textAlign: "center" }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: "3px",
              color: "#F97316",
            }}
          >
            LANGKAH-LANGKAH
          </div>
          <h2
            style={{
              margin: "8px 0 0",
              fontSize: 30,
              fontWeight: 900,
              color: "#1F2937",
              letterSpacing: "-1px",
              lineHeight: 1.1,
            }}
          >
            Cara Pinjam,{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #F97316, #059669)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Gampang Banget
            </span>
          </h2>
          <p
            style={{
              margin: "8px 0 0",
              fontSize: 14,
              color: "#6B7280",
              fontWeight: 500,
            }}
          >
            Dari pilih sampe ambil, cuma segini doang.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 14,
              marginTop: 20,
              textAlign: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                background: "#FFFBEB",
                borderRadius: 20,
                border: "2px solid #FDE68A",
                padding: "22px 18px 20px",
                boxShadow: "0 14px 24px rgba(249,115,22,.14)",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 10,
                  right: 14,
                  fontSize: 28,
                  fontWeight: 900,
                  color: "#FDE68A",
                  lineHeight: 1,
                }}
              >
                1
              </span>
              <div
                style={{
                  width: 64,
                  height: 64,
                  margin: "0 auto",
                  borderRadius: "50%",
                  background: "white",
                  border: "2px solid #FDE68A",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 30,
                  boxShadow: "0 8px 16px rgba(0,0,0,.08)",
                }}
              >
                📸
              </div>
              <div
                style={{
                  fontWeight: 900,
                  fontSize: 18,
                  color: "#1F2937",
                  marginTop: 14,
                }}
              >
                Pilih Alat
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "#78716C",
                  lineHeight: 1.65,
                  marginTop: 6,
                }}
              >
                Lihat di menu Alat, pilih yang kamu butuhin - kamera, mic,
                lampu, dll.
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 12,
                  background: "#F97316",
                  color: "white",
                  padding: "5px 12px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: "0.5px",
                }}
              >
                LANGKAH 1
              </div>
            </div>
            <div
              style={{
                position: "relative",
                background: "#ECFDF5",
                borderRadius: 20,
                border: "2px solid #A7F3D0",
                padding: "22px 18px 20px",
                boxShadow: "0 14px 24px rgba(5,150,105,.14)",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 10,
                  right: 14,
                  fontSize: 28,
                  fontWeight: 900,
                  color: "#A7F3D0",
                  lineHeight: 1,
                }}
              >
                2
              </span>
              <div
                style={{
                  width: 64,
                  height: 64,
                  margin: "0 auto",
                  borderRadius: "50%",
                  background: "white",
                  border: "2px solid #A7F3D0",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 30,
                  boxShadow: "0 8px 16px rgba(0,0,0,.08)",
                }}
              >
                📝
              </div>
              <div
                style={{
                  fontWeight: 900,
                  fontSize: 18,
                  color: "#1F2937",
                  marginTop: 14,
                }}
              >
                Isi Form 30 Detik
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "#78716C",
                  lineHeight: 1.65,
                  marginTop: 6,
                }}
              >
                Nama, kelas, alat, tanggal. Kirim, langsung masuk ke admin.
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 12,
                  background: "#059669",
                  color: "white",
                  padding: "5px 12px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: "0.5px",
                }}
              >
                LANGKAH 2
              </div>
            </div>
            <div
              style={{
                position: "relative",
                background: "#EFF6FF",
                borderRadius: 20,
                border: "2px solid #BFDBFE",
                padding: "22px 18px 20px",
                boxShadow: "0 14px 24px rgba(37,99,235,.14)",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  top: 10,
                  right: 14,
                  fontSize: 28,
                  fontWeight: 900,
                  color: "#BFDBFE",
                  lineHeight: 1,
                }}
              >
                3
              </span>
              <div
                style={{
                  width: 64,
                  height: 64,
                  margin: "0 auto",
                  borderRadius: "50%",
                  background: "white",
                  border: "2px solid #BFDBFE",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 30,
                  boxShadow: "0 8px 16px rgba(0,0,0,.08)",
                }}
              >
                🏃
              </div>
              <div
                style={{
                  fontWeight: 900,
                  fontSize: 18,
                  color: "#1F2937",
                  marginTop: 14,
                }}
              >
                Ambil di Lab DKV
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: "#78716C",
                  lineHeight: 1.65,
                  marginTop: 6,
                }}
              >
                Kalo udah di-ACC, tinggal ambil bawa kartu pelajar. Beres!
              </div>
              <div
                style={{
                  display: "inline-block",
                  marginTop: 12,
                  background: "#2563EB",
                  color: "white",
                  padding: "5px 12px",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: "0.5px",
                }}
              >
                LANGKAH 3
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          marginTop: 14,
          background: "linear-gradient(90deg, #F97316, #EA580C 40%, #059669)",
          borderRadius: 20,
          padding: "22px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 14,
          flexWrap: "wrap",
          boxShadow: "0 14px 28px rgba(249,115,22,.30)",
        }}
      >
        <div>
          <div
            style={{
              fontWeight: 900,
              fontSize: 22,
              color: "white",
              letterSpacing: "-0.5px",
            }}
          >
            Udah siap pinjam?
          </div>
          <div
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,.90)",
              marginTop: 4,
            }}
          >
            Pilih alatnya sekarang, ambil besok juga bisa!
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link
            href="/alat"
            style={{
              background: "white",
              color: "#EA580C",
              padding: "12px 20px",
              borderRadius: 999,
              fontWeight: 900,
              fontSize: 13,
              textDecoration: "none",
            }}
          >
            Lihat Alat
          </Link>
          <Link
            href="/ajukan"
            style={{
              background: "#1F2937",
              color: "white",
              padding: "12px 20px",
              borderRadius: 999,
              fontWeight: 800,
              fontSize: 13,
              textDecoration: "none",
            }}
          >
            Ajukan Langsung
          </Link>
        </div>
      </div>
    </div>
  );
}
