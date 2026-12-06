/** eRatna training lessons on the S N Digital Solns YouTube channel (all public). */
export type Lesson = { n: number; id: string; title: string; topic: string; uploaded: string };

export const eratnaLessons: Lesson[] = [
  { n: 0, id: "qOtl-hSiSf0", title: "Getting Started", topic: "Sign-in, two-step set-up and where to begin", uploaded: "2026-12-04" },
  { n: 1, id: "8L8hm49IKZo", title: "Stock & Inventory", topic: "Diamond, gold and jewellery stock", uploaded: "2026-12-04" },
  { n: 2, id: "mzAiUxTBu_Q", title: "Pricing & Price Revision", topic: "Price lists and bulk revisions", uploaded: "2026-12-04" },
  { n: 3, id: "nlT9CFk6Pdk", title: "Buying & Selling", topic: "Purchases, sales and invoices", uploaded: "2026-12-04" },
  { n: 4, id: "YbL5KlVmGhE", title: "Memo & Consignment", topic: "Memo in and out, returns and aging", uploaded: "2026-12-04" },
  { n: 5, id: "M2mp_Vb4F7Y", title: "Diamond Manufacturing", topic: "Rough to polished process tracking", uploaded: "2026-12-04" },
  { n: 6, id: "Pxh1jNpPFbQ", title: "Jewellery Manufacturing", topic: "Job bags and karigar work", uploaded: "2026-12-04" },
  { n: 7, id: "HZW4LM3LiZ0", title: "Retail Counter (POS)", topic: "Showroom billing and barcodes", uploaded: "2026-12-04" },
  { n: 8, id: "qFJdgePgpIA", title: "Schemes & Services", topic: "Gold savings schemes and services", uploaded: "2026-12-04" },
  { n: 9, id: "2WNT_4KqdJ8", title: "CRM & Follow-ups", topic: "Customers, leads and reminders", uploaded: "2026-12-04" },
  { n: 10, id: "g9dlzptBFIE", title: "Accounts & Finance", topic: "Ledgers, payments and receipts", uploaded: "2026-12-06" },
  { n: 11, id: "KYX-PJ0cUho", title: "Dashboard & Reports", topic: "Daily dashboard and business reports", uploaded: "2026-12-06" },
  { n: 12, id: "USAjXlmy15o", title: "GST & Compliance", topic: "GST invoicing and returns data", uploaded: "2026-12-06" },
  { n: 13, id: "pUvwy8w-yrU", title: "Labs & Integrations", topic: "Certificate labs such as GIA and IGI, and integrations", uploaded: "2026-12-06" },
];

export const lessonLabel = (l: Lesson) => `Lesson ${String(l.n).padStart(2, "0")}: ${l.title}`;
