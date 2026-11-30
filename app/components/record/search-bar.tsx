import { useEffect, useRef, useState } from "react";
import { Icon } from "../dashboard/icons";
import {
  COLUMN_GROUP_LABELS,
  ColumnFilterMode,
  ColumnGroup,
  PO_RECORD_COLUMNS,
  POColumnKey,
} from "./types";

type Props = {
  search: string;
  onSearchChange: (v: string) => void;
  plantFilter: string;
  onPlantChange: (v: string) => void;
  plantOptions: string[];
  poTypeFilter: string;
  onPoTypeChange: (v: string) => void;
  poTypeOptions: string[];
  categoryFilter: string;
  onCategoryChange: (v: string) => void;
  categoryOptions: string[];
  statusFilter: string;
  onStatusChange: (v: string) => void;
  statusOptions: string[];
  rescheduleFilter: string;
  onRescheduleChange: (v: string) => void;
  rescheduleOptions: string[];
  dateFrom: string;
  onDateFromChange: (v: string) => void;
  dateTo: string;
  onDateToChange: (v: string) => void;
  hasFilters: boolean;
  onClearFilters: () => void;
  activeGroup: ColumnFilterMode;
  onActiveGroupChange: (g: ColumnFilterMode) => void;
  populatedColumnKeys: Set<POColumnKey>;
  hiddenCols: Set<POColumnKey>;
  visibleColumnsCount: number;
  onToggleColumn: (k: POColumnKey) => void;
  onSetHiddenCols: (s: Set<POColumnKey>) => void;
};

const ROW_H = 32;
const field: React.CSSProperties = { padding: "8px 10px", borderRadius: 9, border: "1px solid #dde3ea", fontSize: 13, color: "#334155", background: "#f8fafc", outline: "none", width: "100%" };
const lbl: React.CSSProperties = { display: "block", fontSize: 11, color: "#94a3b8", marginBottom: 5, fontWeight: 600 };

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div style={{ flex: "1 1 140px", minWidth: 120 }}>
      <label style={lbl}>{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} style={field}>
        <option value="">ทั้งหมด</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

export function SearchBar(p: Props) {
  const [showCols, setShowCols] = useState(false);
  const [panelPos, setPanelPos] = useState({ top: 0, right: 12 });
  const btnRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!showCols) return;
    const update = () => {
      const r = btnRef.current?.getBoundingClientRect();
      if (r) setPanelPos({ top: r.bottom + 6, right: window.innerWidth - r.right });
    };
    update();
    const close = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!btnRef.current?.contains(t) && !t.closest("[data-col-panel]")) setShowCols(false);
    };
    window.addEventListener("resize", update);
    document.addEventListener("scroll", update, true);
    document.addEventListener("mousedown", close);
    return () => {
      window.removeEventListener("resize", update);
      document.removeEventListener("scroll", update, true);
      document.removeEventListener("mousedown", close);
    };
  }, [showCols]);
  const modes: { key: ColumnFilterMode; label: string }[] = [
    { key: "populated", label: "คอลัมน์ที่มีข้อมูล" },
    { key: "all", label: "ทั้งหมด" },
    ...(Object.keys(COLUMN_GROUP_LABELS) as ColumnGroup[]).map(g => ({ key: g as ColumnFilterMode, label: COLUMN_GROUP_LABELS[g] })),
  ];

  return (
    <div style={{ position: "relative", zIndex: showCols ? 10 : undefined, background: "white", borderRadius: 16, border: "1px solid #e8ecf2", boxShadow: "0 1px 4px rgba(0,0,0,.04)", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-end" }}>
        <div style={{ flex: "2 1 220px" }}>
          <label style={lbl}>ค้นหา</label>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#94a3b8", pointerEvents: "none" }}><Icon.search /></span>
            <input value={p.search} onChange={e => p.onSearchChange(e.target.value)} placeholder="ค้นหาจากทุกคอลัมน์ เช่น PO, Material, Vendor..." style={{ ...field, paddingLeft: 30 }} />
          </div>
        </div>
        <Select label="Plant" value={p.plantFilter} onChange={p.onPlantChange} options={p.plantOptions} />
        <Select label="PO Type" value={p.poTypeFilter} onChange={p.onPoTypeChange} options={p.poTypeOptions} />
        <Select label="Category" value={p.categoryFilter} onChange={p.onCategoryChange} options={p.categoryOptions} />
        <Select label="Status" value={p.statusFilter} onChange={p.onStatusChange} options={p.statusOptions} />
        <Select label="Rescheduling Date" value={p.rescheduleFilter} onChange={p.onRescheduleChange} options={p.rescheduleOptions} />
        <div style={{ flex: "1 1 140px" }}>
          <label style={lbl}>Create Date จาก</label>
          <input type="date" value={p.dateFrom} onChange={e => p.onDateFromChange(e.target.value)} style={field} />
        </div>
        <div style={{ flex: "1 1 140px" }}>
          <label style={lbl}>ถึง</label>
          <input type="date" value={p.dateTo} onChange={e => p.onDateToChange(e.target.value)} style={field} />
        </div>
        <button onClick={p.onClearFilters} disabled={!p.hasFilters} aria-hidden={!p.hasFilters} tabIndex={p.hasFilters ? 0 : -1} style={{ padding: "8px 14px", border: "1px solid #dde3ea", borderRadius: 9, background: "white", color: "#64748b", fontSize: 13, cursor: "pointer", visibility: p.hasFilters ? "visible" : "hidden" }}>ล้างตัวกรอง</button>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", borderTop: "1px solid #f0f3f8", paddingTop: 12 }}>
        <span style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600, marginRight: 4 }}>คอลัมน์:</span>
        {modes.map(m => {
          const on = p.activeGroup === m.key;
          return (
            <button key={m.key} onClick={() => p.onActiveGroupChange(m.key)}
              style={{ padding: "4px 12px", borderRadius: 20, border: `1px solid ${on ? "#3d5a73" : "#dde3ea"}`, background: on ? "#3d5a73" : "white", color: on ? "white" : "#64748b", fontSize: 12, cursor: "pointer" }}>{m.label}</button>
          );
        })}
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 11, color: "#94a3b8" }}>แสดง {p.visibleColumnsCount} คอลัมน์</span>
        <button ref={btnRef} onClick={() => setShowCols(s => !s)} style={{ padding: "4px 12px", borderRadius: 8, border: "1px solid #dde3ea", background: "white", color: "#475569", fontSize: 12, cursor: "pointer" }}>
          เลือกคอลัมน์ {showCols ? "▲" : "▼"}
        </button>
      </div>

      {showCols && (
        <div data-col-panel style={{ position: "fixed", right: Math.max(12, panelPos.right), top: panelPos.top, width: "min(320px, calc(100vw - 24px))", zIndex: 50, border: "1px solid #e8ecf2", borderRadius: 12, background: "white", boxShadow: "0 8px 24px rgba(0,0,0,.18)", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderBottom: "1px solid #f0f3f8", fontSize: 13, fontWeight: 700, color: "#334155" }}>
            <span>คอลัมน์จาก Excel ({PO_RECORD_COLUMNS.length})</span>
            <span style={{ display: "flex", gap: 12 }}>
              <button onClick={() => p.onSetHiddenCols(new Set())} style={{ fontSize: 12, border: "none", background: "transparent", color: "#3d5a73", cursor: "pointer", fontWeight: 700 }}>แสดงทั้งหมด</button>
              <button onClick={() => setShowCols(false)} style={{ fontSize: 12, border: "none", background: "transparent", color: "#64748b", cursor: "pointer" }}>ปิด</button>
            </span>
          </div>
          <div style={{ maxHeight: ROW_H * 9, overflowY: "auto", padding: "0 14px" }}>
            {PO_RECORD_COLUMNS.map((c, i) => {
              const has = p.populatedColumnKeys.has(c.key);
              return (
                <label key={c.key} style={{ display: "flex", alignItems: "center", gap: 8, height: ROW_H, fontSize: 13, color: has ? "#334155" : "#94a3b8", cursor: "pointer" }}>
                  <input type="checkbox" checked={!p.hiddenCols.has(c.key)} onChange={() => p.onToggleColumn(c.key)} />
                  <span style={{ color: "#b0bcc8", fontSize: 12, minWidth: 26 }}>#{i + 1}</span>
                  <span style={{ flex: 1 }}>{c.label}</span>
                  {has && <span style={{ fontSize: 10, padding: "1px 7px", borderRadius: 10, background: "#e6f6ec", color: "#2d7a5a", fontWeight: 600 }}>มีข้อมูล</span>}
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

