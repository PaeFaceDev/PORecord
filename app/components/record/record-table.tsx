import { useEffect, useRef } from "react";
import { LoadingSpinner } from "../dashboard/loading-spinner";
import { POColumn, PORecordItem } from "./types";

const PAGE_SIZE = 25;

type Props = {
  records: PORecordItem[];
  columns: readonly POColumn[];
  loading: boolean;
  page: number;
  filterEpoch: number;
  onPageChange: (p: number) => void;
  onView: (r: PORecordItem) => void;
  onEdit: (r: PORecordItem) => void;
  onDuplicate: (r: PORecordItem) => void;
  onDelete: (r: PORecordItem) => void;
};

const pill = (text: string, bg: string, color: string) => (
  <span style={{ background: bg, color, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap" }}>{text}</span>
);

function renderCell(col: POColumn, r: PORecordItem) {
  const v = r[col.key];
  if (!v) return <span style={{ color: "#cbd5e1" }}>-</span>;
  if (col.key === "status") {
    if (v === "Have") return pill(v, "#f0faf4", "#2d7a5a");
    if (v === "Not Have") return pill(v, "#fff1f2", "#e11d48");
    return pill(v, "#eef3f8", "#3d5a73");
  }
  if (col.key === "plant") return <span style={{ background: "#eef2f7", color: "#4a6070", padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600 }}>{v}</span>;
  if (col.key === "poType") return pill(v, "#eef3f8", "#3d5a73");
  return v;
}

export function RecordTable({ records, columns, loading, page, filterEpoch, onPageChange, onView, onEdit, onDuplicate, onDelete }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollRef.current?.scrollTo({ top: 0 }); }, [filterEpoch, page]);

  const pages = Math.max(1, Math.ceil(records.length / PAGE_SIZE));
  const cur = Math.min(page, pages);
  const rows = records.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);
  const start = records.length === 0 ? 0 : (cur - 1) * PAGE_SIZE + 1;

  const act = (label: string, fn: () => void, color = "#64748b") => (
    <button onClick={e => { e.stopPropagation(); fn(); }} style={{ border: "none", background: "transparent", color, fontSize: 12, cursor: "pointer", padding: "2px 6px" }}>{label}</button>
  );
  const pg = (label: string, target: number, disabled: boolean) => (
    <button onClick={() => onPageChange(target)} disabled={disabled} style={{ padding: "5px 11px", border: "1px solid #dde3ea", borderRadius: 8, background: "white", color: "#64748b", fontSize: 12, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1 }}>{label}</button>
  );

  return (
    <div style={{ background: "white", borderRadius: 16, border: "1px solid #e8ecf2", boxShadow: "0 1px 4px rgba(0,0,0,.04)", position: "relative", display: "flex", flexDirection: "column", minHeight: 400 }}>
      <div style={{ padding: "14px 20px", borderBottom: "1px solid #f0f3f8" }}>
        <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#334155" }}>รายการ PO</p>
        <p style={{ margin: "2px 0 0", fontSize: 11.5, color: "#94a3b8" }}>แสดงเฉพาะคอลัมน์สำคัญ · คลิกแถวเพื่อดูรายละเอียดทั้งหมด</p>
      </div>

      <div ref={scrollRef} style={{ overflow: "auto", maxHeight: "60vh", scrollbarGutter: "stable" }}>
        {rows.length === 0 ? (
          <div style={{ textAlign: "center", padding: 48, color: "#94a3b8", fontSize: 13 }}>ไม่พบข้อมูล</div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead style={{ position: "sticky", top: 0, zIndex: 1 }}>
              <tr style={{ background: "#f8fafc" }}>
                {columns.map(c => (
                  <th key={c.key} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.04em", textTransform: "uppercase", whiteSpace: "nowrap", background: "#f8fafc" }}>{c.label}</th>
                ))}
                <th style={{ padding: "10px 14px", background: "#f8fafc", fontSize: 11, color: "#94a3b8", textAlign: "right" }}>จัดการ</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const bg = i % 2 ? "#fafbfd" : "white";
                return (
                  <tr key={`${r.id}-${i}`} className="po-record-row" onClick={() => onView(r)} style={{ borderTop: "1px solid #f0f3f8", cursor: "pointer" }}>
                    {columns.map(c => (
                      <td key={c.key} style={{ padding: "9px 14px", fontSize: 12, color: "#475569", whiteSpace: "nowrap", background: bg, fontFamily: c.key === "po" || c.key === "material" ? "monospace" : undefined, maxWidth: 260, overflow: "hidden", textOverflow: "ellipsis" }}>{renderCell(c, r)}</td>
                    ))}
                    <td style={{ padding: "9px 14px", whiteSpace: "nowrap", textAlign: "right", background: bg }}>
                      {act("ดู", () => onView(r), "#3d5a73")}
                      {/* {act("แก้ไข", () => onEdit(r))} */}
                      {/* {act("คัดลอก", () => onDuplicate(r))} */}
                      {/* {act("ลบ", () => onDelete(r), "#e11d48")} */}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <div style={{ padding: "12px 20px", borderTop: "1px solid #f0f3f8", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, color: "#94a3b8", flexWrap: "wrap", gap: 8 }}>
        <span>แสดง {start}-{Math.min(cur * PAGE_SIZE, records.length)} จาก {records.length}</span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {pg("« แรก", 1, cur <= 1)}
          {pg("‹ ก่อนหน้า", cur - 1, cur <= 1)}
          <span style={{ padding: "0 8px", color: "#475569" }}>หน้า {cur} / {pages}</span>
          {pg("ถัดไป ›", cur + 1, cur >= pages)}
          {pg("สุดท้าย »", pages, cur >= pages)}
        </div>
      </div>

      {loading && (
        <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,.7)", zIndex: 2, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 16, gap: 8, color: "#3d5a73", fontWeight: 600, fontSize: 13 }}>
          <LoadingSpinner size={18} /> กำลังโหลดข้อมูล...
        </div>
      )}
    </div>
  );
}
