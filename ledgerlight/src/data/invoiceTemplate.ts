import type { InvoiceLine, InvoicePreview, Party } from "../types/case";
import { BUYER_ENTITY } from "../lib/domain";

/** Fictional vendors. Any resemblance to real companies is coincidental. */
export interface VendorProfile {
  id: string;
  name: string;
  addressLines: string[];
  vatId: string;
  iban: string;
  email: string;
}

export const VENDORS = {
  arcadia: v("V-100482", "Arcadia Steel Components", ["Industriestraße 14", "40210 Düsseldorf, DE"], "DE298344120", "DE44 3004 0000 0123 4567 89", "billing@arcadia-steel.example"),
  kestrel: v("V-100517", "Kestrel Logistics GmbH", ["Hafenweg 3", "20457 Hamburg, DE"], "DE811902334", "DE12 2005 0550 1002 3344 55", "ar@kestrel-logistics.example"),
  polaris: v("V-100623", "Polaris IT Solutions", ["Kingsway House 2", "Leeds LS1 4AP, UK"], "GB204581113", "GB33 BUKB 2020 1555 5555 55", "invoices@polaris-it.example"),
  meridian: v("V-100771", "Meridian Chemicals BV", ["Havenstraat 88", "3011 Rotterdam, NL"], "NL853301442B01", "NL91 ABNA 0417 1643 00", "finance@meridian-chem.example"),
  copperleaf: v("V-100804", "Copperleaf Engineering", ["Rue de l'Usine 22", "69007 Lyon, FR"], "FR40303265045", "FR76 3000 6000 0112 3456 7890 189", "compta@copperleaf.example"),
  halcyon: v("V-100866", "Halcyon Freight Ltd", ["Dock Road 7", "Felixstowe IP11 3SY, UK"], "GB998812004", "GB82 WEST 1234 5698 7654 32", "billing@halcyon-freight.example"),
  lumen: v("V-100912", "Lumen Print Works", ["Via Torino 61", "20123 Milano, IT"], "IT07643520567", "IT60 X054 2811 1010 0000 0123 456", "fatture@lumenprint.example"),
  brightwell: v("V-101004", "Brightwell Office Supply", ["Main Street 140", "Dublin D02 X285, IE"], "IE6388047V", "IE29 AIBK 9311 5212 3456 78", "accounts@brightwell.example"),
  nordlicht: v("V-101067", "Nordlicht Packaging AB", ["Sveavägen 21", "111 34 Stockholm, SE"], "SE556677889901", "SE45 5000 0000 0583 9825 7466", "ekonomi@nordlicht-pack.example"),
  sundial: v("V-101125", "Sundial Catering Services", ["Calle Mayor 9", "28013 Madrid, ES"], "ESB12345678", "ES91 2100 0418 4502 0005 1332", "facturas@sundial.example"),
  riverstone: v("V-101190", "Riverstone Security", ["Avenue Louise 54", "1050 Brussels, BE"], "BE0477472701", "BE68 5390 0754 7034", "billing@riverstone-sec.example"),
  quarry: v("V-101233", "Quarry Lane Tools", ["Unit 4, Quarry Lane", "Sheffield S9 3AA, UK"], "GB431129876", "GB15 HBUK 4012 7612 3456 78", "sales@quarrylane.example"),
  ostara: v("V-101298", "Ostara Energy", ["Energiestraat 1", "1043 Amsterdam, NL"], "NL001234567B88", "NL20 INGB 0001 2345 67", "billing@ostara-energy.example"),
  bluefin: v("V-101342", "Bluefin Marine Parts", ["Kaj 12", "8000 Aarhus, DK"], "DK13585628", "DK50 0040 0440 1162 43", "invoice@bluefin-marine.example"),
  tessaline: v("V-101405", "Tessaline Fasteners", ["Ul. Fabryczna 17", "50-224 Wrocław, PL"], "PL8971234567", "PL61 1090 1014 0000 0712 1981 2874", "faktury@tessaline.example"),
  granite: v("V-101466", "Granite Bay Electrical", ["Ringstraße 40", "1010 Wien, AT"], "ATU12345678", "AT61 1904 3002 3457 3201", "office@granitebay.example"),
  fernhill: v("V-101520", "Fernhill Courier Services", ["High Street 201", "Bristol BS1 2AW, UK"], "GB774410021", "GB71 NWBK 6016 1331 9268 19", "accounts@fernhill.example"),
  alder: v("V-101577", "Alder & Finch Consulting", ["Grand Rue 3", "1204 Genève, CH"], "CHE123456789", "CH93 0076 2011 6238 5295 7", "hello@alderfinch.example"),
  pellucid: v("V-101633", "Pellucid Water Systems", ["Hauptplatz 6", "8010 Graz, AT"], "ATU98765432", "AT48 3200 0000 1234 5864", "billing@pellucid.example"),
  marlowe: v("V-101690", "Marlowe Events", ["Rua Augusta 100", "1100-053 Lisboa, PT"], "PT501234567", "PT50 0002 0123 1234 5678 9015 4", "eventos@marlowe.example"),
  orchard: v("V-101744", "Orchard Lane Foods", ["Market Square 5", "Cork T12 XY45, IE"], "IE9700053D", "IE64 IRCE 9205 0112 3456 78", "billing@orchardlane.example"),
  vantor: v("V-101802", "Vantor Telecom", ["Plac Grzybowski 10", "00-104 Warszawa, PL"], "PL5252344078", "PL27 1140 2004 0000 3002 0135 5387", "billing@vantor.example"),
} as const;

export type VendorKey = keyof typeof VENDORS;

function v(id: string, name: string, addressLines: string[], vatId: string, iban: string, email: string): VendorProfile {
  return { id, name, addressLines, vatId, iban, email };
}

export const BILL_TO: Party = {
  name: BUYER_ENTITY,
  addressLines: ["Accounts Payable – Shared Services", "Harbourfront 12", "1015 Fictionville, EU"],
  vatId: "EU000111222",
};

export interface InvoiceOverrides {
  documentType?: InvoicePreview["documentType"];
  invoiceNumber: string;
  invoiceDate: string;
  dueDate?: string;
  poNumber: string;
  grReference?: string;
  paymentTerms?: string;
  taxRate?: number;
  lines: InvoiceLine[];
  notes?: string;
  iban?: string;
}

/** Shared invoice model: every case renders through the same template with its own overrides. */
export function buildInvoice(vendor: VendorProfile, o: InvoiceOverrides): InvoicePreview {
  return {
    documentType: o.documentType ?? "Invoice",
    vendor: {
      name: vendor.name,
      addressLines: vendor.addressLines,
      vatId: vendor.vatId,
      iban: o.iban ?? vendor.iban,
      email: vendor.email,
    },
    billTo: BILL_TO,
    invoiceNumber: o.invoiceNumber,
    invoiceDate: o.invoiceDate,
    dueDate: o.dueDate ?? shiftDays(o.invoiceDate, 30),
    poNumber: o.poNumber,
    grReference: o.grReference ?? "–",
    paymentTerms: o.paymentTerms ?? "Net 30 days",
    currency: "EUR",
    taxRate: o.taxRate ?? 0.2,
    lines: o.lines,
    notes: o.notes,
  };
}

export function invoiceTotals(inv: InvoicePreview): { net: number; tax: number; gross: number } {
  const net = round2(inv.lines.reduce((sum, l) => sum + l.quantity * l.unitPrice, 0));
  const tax = round2(net * inv.taxRate);
  return { net, tax, gross: round2(net + tax) };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function shiftDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate.slice(0, 10)}T12:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
