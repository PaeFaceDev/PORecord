type Props = {
  filteredCount: number;
  totalCount: number;
  uniquePOs: number;
  uniqueMaterials: number;
  uniquePlants: number;
};

export function KpiCards({ filteredCount, totalCount, uniquePOs, uniqueMaterials, uniquePlants }: Props) {
  const cards = [
    { label: "รายการที่แสดง", value: filteredCount, sub: `จากทั้งหมด ${totalCount}`, color: "#5491b5", bg: "#eef5fb" },
    { label: "จำนวน PO", value: uniquePOs, sub: "PO ไม่ซ้ำ", color: "#72b49a", bg: "#f0faf4" },
    { label: "จำนวน Material", value: uniqueMaterials, sub: "Material ไม่ซ้ำ", color: "#8b5cf6", bg: "#f5f3ff" },
    { label: "จำนวน Plant", value: uniquePlants, sub: "Plant ที่พบ", color: "#e0a458", bg: "#fff8ed" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 14 }}>
      {cards.map(c => (
        <div key={c.label} style={{ background: "white", borderRadius: 16, border: "1px solid #e8ecf2", boxShadow: "0 1px 4px rgba(0,0,0,.04)", padding: "16px 20px", borderLeft: `4px solid ${c.color}` }}>
          <p style={{ margin: 0, fontSize: 12, color: "#94a3b8", fontWeight: 600 }}>{c.label}</p>
          <p style={{ margin: "6px 0 2px", fontSize: 26, fontWeight: 800, color: c.color }}>{c.value.toLocaleString()}</p>
          <span style={{ fontSize: 11, background: c.bg, color: c.color, padding: "1px 8px", borderRadius: 20 }}>{c.sub}</span>
        </div>
      ))}
    </div>
  );
}
