"use client";

export default function TombolHapus({ id, nama, hapusAlat }: any) {
  return (
    <form
      action={hapusAlat}
      style={{ flex: 1 }}
      onSubmit={(e: any) => {
        if (
          !confirm(
            `Yakin hapus "${nama}"? Alat yang masih dipinjam gak bisa dihapus!`,
          )
        )
          e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        style={{
          width: "100%",
          background: "#DC2626",
          color: "white",
          padding: "11px",
          borderRadius: 999,
          fontWeight: 900,
          border: "none",
          cursor: "pointer",
          fontSize: 13,
        }}
      >
        🗑 Hapus
      </button>
    </form>
  );
}
