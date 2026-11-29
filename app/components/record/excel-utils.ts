import * as XLSX from "xlsx";
import { DATE_KEYS, PO_RECORD_COLUMNS, POColumnKey, PORecordItem, emptyFields } from "./types";

const str = (v: unknown) => (v === null || v === undefined ? "" : String(v).trim());

function excelDate(v: unknown): string {
  if (typeof v === "number") {
    const d = XLSX.SSF.parse_date_code(v);
    if (d) return `${d.y}-${String(d.m).padStart(2, "0")}-${String(d.d).padStart(2, "0")}`;
  }
  const s = str(v);
  return s.length >= 10 && /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : s;
}

/** แปลงผลลัพธ์จาก /api/PoCheck เป็น record */
export function mapPoCheckResponseToRecords(data: unknown): PORecordItem[] {
  if (!Array.isArray(data)) return [];
  const now = new Date().toISOString();
  return data.map((raw, i) => {
    const r = (raw ?? {}) as Record<string, unknown>;
    return {
      ...emptyFields(),
      id: `api-${i}-${str(r.index) || str(r.po)}`,
      plant: str(r.plant),
      po: str(r.po),
      item: str(r.item),
      category: str(r.category),
      material: str(r.material),
      createDate: excelDate(r.createDate),
      poType: str(r.poType),
      reschedulingDate: excelDate(r.reschedulingDate),
      status: str(r.isStatus),
      apiIndex: str(r.index),
      statusReceivingName: str(r.statusReceivingName),
      statusReceivingCode: str(r.statusReceivingCode),
      createdAt: now,
      updatedAt: now,
    };
  });
}

/** อ่าน workbook (รูปแบบเดียวกับ PO Create.xlsx) เป็น record */
export function parseWorkbookToRecords(
  wb: XLSX.WorkBook,
  idPrefix = "import"
): { records: PORecordItem[]; skippedEmptyRows: number } {
  const sheet = wb.Sheets[wb.SheetNames[0]];
  if (!sheet) return { records: [], skippedEmptyRows: 0 };
  const rows = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: "", raw: true });
  if (rows.length === 0) return { records: [], skippedEmptyRows: 0 };

  // จับคู่หัวคอลัมน์ (รองรับชื่อซ้ำ เช่น Unit / Delivery Completed ตามลำดับ)
  const used = new Set<POColumnKey>();
  const colMap: (POColumnKey | null)[] = (rows[0] as unknown[]).map(h => {
    const label = str(h).toLowerCase();
    const col = PO_RECORD_COLUMNS.find(c => !used.has(c.key) && c.label.toLowerCase() === label);
    if (!col) return null;
    used.add(col.key);
    return col.key;
  });

  const now = new Date().toISOString();
  const records: PORecordItem[] = [];
  let skipped = 0;
  rows.slice(1).forEach((row, idx) => {
    const rec: PORecordItem = { ...emptyFields(), id: `${idPrefix}-${idx}`, createdAt: now, updatedAt: now };
    (row as unknown[]).forEach((cell, ci) => {
      const key = colMap[ci];
      if (!key) return;
      rec[key] = DATE_KEYS.has(key) ? excelDate(cell) : str(cell);
    });
    if (!rec.po && !rec.material) skipped++;
    else records.push(rec);
  });
  return { records, skippedEmptyRows: skipped };
}

export function buildWorkbookFromRecords(records: PORecordItem[], sheetName = "Sheet1"): XLSX.WorkBook {
  const aoa = [
    PO_RECORD_COLUMNS.map(c => c.label),
    ...records.map(r => PO_RECORD_COLUMNS.map(c => r[c.key] ?? "")),
  ];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), sheetName);
  return wb;
}
