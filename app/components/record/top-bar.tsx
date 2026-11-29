import { useRef } from "react";
import { Icon } from "../dashboard/icons";
import { LoadingSpinner } from "../dashboard/loading-spinner";

type Props = {
  onToggleOpen: () => void;
  totalRecords: number;
  dataSource: "api" | "imported";
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (v: string) => void;
  onDateToChange: (v: string) => void;
  loading: boolean;
  saving: boolean;
  canExport: boolean;
  onSync: () => void;
  onFileSelected: (file: File) => void;
  onExport: () => void;
  onAddNew: () => void;
};

const btn = (bg: string, color: string, border = "none"): React.CSSProperties => ({
  display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: bg, color,
  border, borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: "pointer", flexShrink: 0, whiteSpace: "nowrap",
});

export function TopBar(p: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  return (
    <header style={{ minHeight: 60, background: "white", borderBottom: "1px solid #e8ecf2", display: "flex", alignItems: "center", padding: "8px 24px", gap: 14, flexShrink: 0, flexWrap: "wrap" }}>
      <button onClick={p.onToggleOpen} style={{ width: 36, height: 36, borderRadius: 9, border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#64748b" }}>
        <Icon.menu />
      </button>
      <div style={{ flex: 1, minWidth: 160 }}>
        <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#1e293b" }}>Record PO</p>
        <p style={{ margin: 0, fontSize: 11, color: "#94a3b8" }}>
          {p.totalRecords.toLocaleString()} รายการ · แหล่งข้อมูล: {p.dataSource === "api" ? "API" : "ไฟล์ที่นำเข้า"}
        </p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        {[
          { label: "วันที่เริ่มต้น", val: p.dateFrom, set: p.onDateFromChange },
          { label: "วันที่สิ้นสุด", val: p.dateTo, set: p.onDateToChange },
        ].map(f => (
          <div key={f.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600 }}>{f.label}</label>
            <input type="date" value={f.val} onChange={e => f.set(e.target.value)}
              style={{ padding: "7px 10px", borderRadius: 9, border: "1px solid #dde3ea", fontSize: 13, color: "#334155", background: "#f8fafc", outline: "none" }} />
          </div>
        ))}
        <button onClick={p.onSync} disabled={p.loading} style={{ ...btn("#1db124", "white"), opacity: p.loading ? 0.75 : 1 }}>
          {p.loading ? <LoadingSpinner size={12} color="white" /> : <Icon.search />} {p.loading ? "กำลังโหลด..." : "Sync Data"}
        </button>
        <input ref={fileRef} type="file" accept=".xlsx,.xls" hidden
          onChange={e => { const f = e.target.files?.[0]; if (f) p.onFileSelected(f); e.target.value = ""; }} />
        <button onClick={() => fileRef.current?.click()} style={btn("white", "#475569", "1px solid #dde3ea")}>นำเข้า Excel</button>
        <button onClick={p.onExport} disabled={!p.canExport} style={{ ...btn("white", "#475569", "1px solid #dde3ea"), opacity: p.canExport ? 1 : 0.5 }}>
          <Icon.download /> ส่งออก
        </button>
        <button onClick={p.onAddNew} disabled={p.saving} style={btn("#3d5a73", "white")}>+ เพิ่มรายการ</button>
      </div>
    </header>
  );
}
