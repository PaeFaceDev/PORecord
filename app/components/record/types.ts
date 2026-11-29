export type ColumnGroup = "main" | "quantity" | "price" | "delivery" | "other";
export type ColumnFilterMode = "populated" | "all" | ColumnGroup;

export const COLUMN_GROUP_LABELS: Record<ColumnGroup, string> = {
  main: "หลัก",
  quantity: "จำนวน",
  price: "ราคา",
  delivery: "จัดส่ง",
  other: "อื่น ๆ",
};

// คอลัมน์ตามไฟล์ PO Create (Excel) เรียงตามลำดับเดิม
export const PO_RECORD_COLUMNS = [
  { key: "plant", label: "Plant", group: "main" },
  { key: "po", label: "PO", group: "main" },
  { key: "item", label: "Item", group: "main" },
  { key: "category", label: "Category", group: "main" },
  { key: "material", label: "Material", group: "main" },
  { key: "shortText", label: "Short text", group: "main" },
  { key: "createDate", label: "Create Date", group: "main" },
  { key: "quantity", label: "Quantity", group: "quantity" },
  { key: "unit", label: "Unit", group: "quantity" },
  { key: "unit2", label: "Unit", group: "quantity" },
  { key: "taxCode", label: "Tax code", group: "price" },
  { key: "netPrice", label: "Net price", group: "price" },
  { key: "currency", label: "Currency", group: "price" },
  { key: "poPriceUnit", label: "Po price unit", group: "price" },
  { key: "priceUnit", label: "Price unit", group: "price" },
  { key: "deliveryDate", label: "Delivery Date", group: "delivery" },
  { key: "deliveryQuantity", label: "Delivery Quantity", group: "delivery" },
  { key: "deliveryCompleted", label: "Delivery Completed", group: "delivery" },
  { key: "purchaseGroup", label: "Purchase Group", group: "other" },
  { key: "purchaseOrg", label: "Purchase Org.", group: "other" },
  { key: "poType", label: "PO Type", group: "main" },
  { key: "supplying", label: "Supplying (Issuing)", group: "other" },
  { key: "vendor", label: "Vendor", group: "other" },
  { key: "createPerson", label: "Create Person", group: "other" },
  { key: "deleteFlag", label: "Delete Flag", group: "other" },
  { key: "refuse", label: "Refuse", group: "other" },
  { key: "purchaseRequisition", label: "Purchase Requisition", group: "other" },
  { key: "location", label: "Location", group: "other" },
  { key: "deliveryCompleted2", label: "Delivery Completed", group: "delivery" },
  { key: "status", label: "Status", group: "main" },
  { key: "reschedulingDate", label: "Rescheduling Date", group: "delivery" },
  { key: "cancelProcess", label: "Cancel Process", group: "other" },
] as const;

export type POColumnKey = (typeof PO_RECORD_COLUMNS)[number]["key"];
export type POColumn = (typeof PO_RECORD_COLUMNS)[number];

export type PORecordFields = Record<POColumnKey, string>;

export type PORecordItem = PORecordFields & {
  id: string;
  apiIndex?: string;
  statusReceivingName?: string;
  statusReceivingCode?: string;
  createdAt?: string;
  updatedAt?: string;
};

// คอลัมน์สำคัญที่โชว์เป็นค่าเริ่มต้น
export const CORE_VISIBLE_KEYS: ReadonlySet<POColumnKey> = new Set<POColumnKey>([
  "status",
  "plant",
  "po",
  "item",
  "category",
  "material",
  "poType",
  "createDate",
  "reschedulingDate",
]);

export const DATE_KEYS: ReadonlySet<POColumnKey> = new Set<POColumnKey>([
  "createDate",
  "deliveryDate",
  "reschedulingDate",
]);

export type NoticeState = { type: "error" | "success" | "info"; text: string };
export type RecordModalMode = "view" | "edit" | "create";

export function emptyFields(): PORecordFields {
  const f = {} as PORecordFields;
  for (const c of PO_RECORD_COLUMNS) f[c.key] = "";
  return f;
}
