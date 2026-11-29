import { useState } from "react";
import { Icon } from "../dashboard/icons";
import {
  COLUMN_GROUP_LABELS,
  ColumnGroup,
  DATE_KEYS,
  PO_RECORD_COLUMNS,
  PORecordFields,
  PORecordItem,
  RecordModalMode,
  emptyFields,
} from "./types";

type Props = {
  mode: RecordModalMode;
  initialRecord: PORecordItem | null;
  saving: boolean;
  onClose: () => void;
  onSave: (fields: PORecordFields, existingId?: string) => void | Promise<void>;
  onSwitchToEdit: () => void;
};

const TITLES: Record<RecordModalMode, string> = { view: "รายละเอียด PO", edit: "แก้ไขรายการ PO", create: "เพิ่มรายการ PO" };

export function DetailModal({ mode, initialRecord, saving, onClose, onSave, onSwitchToEdit }: Props) {
  const [fields, setFields] = useState<PORecordFields>(() => {
    const base = emptyFields();
    if (initialRecord) for (const c of PO_RECORD_COLUMNS) base[c.key] = initialRecord[c.key] ?? "";
    return base;
  });
  const readOnly = mode === "view";
  const groups = Object.keys(COLUMN_GROUP_LABELS) as ColumnGroup[];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    void onSave(fields, mode === "edit" ? initialRecord?.id : undefined);
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(30,41,59,.28)", backdropFilter: "blur(3px)" }} onClick={onClose} />
      <form onSubmit={submit} style={{ position: "relative", background: "white", borderRadius: 18, boxShadow: "0 20px 60px rgba(0,0,0,.14)", width: "100%", maxWidth: 820, maxHeight: "92vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ padding: "18px 22px", borderBottom: "1px solid #f1f4f8", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ fontSize: 11, color: "#94a3b8", margin: "0 0 3px" }}>{TITLES[mode]}</p>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1e293b", margin: 0, fontFamily: "monospace" }}>
              {fields.po || "PO ใหม่"} {fields.item && `/ ${fields.item}`}
            </h3>
          </div>
          <button type="button" onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: "none", background: "transparent", cursor: "pointer", color: "#94a3b8", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon.close /></button>
        </div>

        <div style={{ padding: "16px 22px", overflowY: "auto", display: "flex", flexDirection: "column", gap: 18 }}>
          {groups.map(g => {
            const cols = PO_RECORD_COLUMNS.filter(c => c.group === g);
            return (
              <div key={g}>
                <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: "#3d5a73" }}>{COLUMN_GROUP_LABELS[g]}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 10 }}>
                  {cols.map(c => (
                    <div key={c.key} style={{ background: readOnly ? "#f8fafc" : "transparent", borderRadius: 10, padding: readOnly ? "10px 12px" : 0 }}>
                      <label style={{ display: "block", fontSize: 10.5, color: "#94a3b8", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.04em" }}>{c.label}</label>
                      {readOnly ? (
                        <div style={{ fontSize: 13, fontWeight: 600, color: "#334155", wordBreak: "break-all", minHeight: 18 }}>{fields[c.key] || "-"}</div>
                      ) : (
                        <input type={DATE_KEYS.has(c.key) ? "date" : "text"} value={fields[c.key]} onChange={e => setFields(f => ({ ...f, [c.key]: e.target.value }))}
                          style={{ width: "100%", padding: "7px 10px", borderRadius: 8, border: "1px solid #dde3ea", fontSize: 13, color: "#334155", background: "#f8fafc", outline: "none" }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {readOnly && initialRecord && (initialRecord.statusReceivingName || initialRecord.statusReceivingCode) && (
            <div>
              <p style={{ margin: "0 0 8px", fontSize: 12, fontWeight: 700, color: "#3d5a73" }}>สถานะการรับ (จาก API)</p>
              <div style={{ fontSize: 13, color: "#334155" }}>{initialRecord.statusReceivingName || "-"} · รหัส {initialRecord.statusReceivingCode || "-"}</div>
            </div>
          )}
        </div>

        <div style={{ padding: "14px 22px", borderTop: "1px solid #f1f4f8", display: "flex", justifyContent: "flex-end", gap: 8, background: "#fafbfc" }}>
          <button type="button" onClick={onClose} style={{ padding: "8px 16px", borderRadius: 8, border: "1px solid #e2e8f0", background: "white", color: "#64748b", fontSize: 13, cursor: "pointer" }}>ปิด</button>
          {readOnly ? (
            <button type="button" onClick={onSwitchToEdit} style={{ padding: "8px 18px", borderRadius: 8, border: "none", background: "#3d5a73", color: "white", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>แก้ไข</button>
          ) : (
            <button type="submit" disabled={saving} style={{ padding: "8px 18px", borderRadius: 8, border: "none", background: "#3d5a73", color: "white", fontSize: 13, fontWeight: 500, cursor: "pointer", opacity: saving ? 0.7 : 1 }}>{saving ? "กำลังบันทึก..." : "บันทึก"}</button>
          )}
        </div>
      </form>
    </div>
  );
}
