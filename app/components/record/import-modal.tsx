type Props = {
  fileName: string;
  recordCount: number;
  skippedEmptyRows: number;
  saving: boolean;
  onCancel: () => void;
  onConfirm: (mode: "append" | "replace") => void;
};

export function ImportModal({ fileName, recordCount, skippedEmptyRows, saving, onCancel, onConfirm }: Props) {
  const btn = (bg: string, color: string, border = "none"): React.CSSProperties => ({ padding: "8px 16px", borderRadius: 8, border, background: bg, color, fontSize: 13, fontWeight: 600, cursor: "pointer", opacity: saving ? 0.7 : 1 });
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 55, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(30,41,59,.28)", backdropFilter: "blur(3px)" }} onClick={onCancel} />
      <div style={{ position: "relative", background: "white", borderRadius: 18, boxShadow: "0 20px 60px rgba(0,0,0,.14)", width: "100%", maxWidth: 440, padding: 24 }}>
        <h3 style={{ margin: "0 0 4px", fontSize: 16, color: "#1e293b" }}>นำเข้าไฟล์ Excel</h3>
        <p style={{ margin: "0 0 16px", fontSize: 12, color: "#94a3b8", wordBreak: "break-all" }}>{fileName}</p>
        <div style={{ background: "#f8fafc", borderRadius: 12, padding: 14, fontSize: 13, color: "#334155", display: "flex", flexDirection: "column", gap: 6 }}>
          <span>พบข้อมูล PO: <b>{recordCount.toLocaleString()}</b> รายการ</span>
          <span>ข้ามแถวว่าง: <b>{skippedEmptyRows.toLocaleString()}</b> แถว</span>
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
          <button onClick={onCancel} style={btn("white", "#64748b", "1px solid #e2e8f0")}>ยกเลิก</button>
          <button onClick={() => onConfirm("append")} disabled={saving} style={btn("#eef3f8", "#2a4a62")}>เพิ่มต่อท้าย</button>
          <button onClick={() => onConfirm("replace")} disabled={saving} style={btn("#3d5a73", "white")}>แทนที่ข้อมูลเดิม</button>
        </div>
      </div>
    </div>
  );
}
