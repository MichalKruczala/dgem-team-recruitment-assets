import type { ReactNode } from "react";
import { invoiceTotals } from "../../data/invoiceTemplate";
import { cn } from "../../lib/cn";
import { formatDate, formatMoney, formatNumber } from "../../lib/format";
import type { ApCase, FieldKey } from "../../types/case";

type Region =
  | "vendor"
  | "iban"
  | "invoiceNumber"
  | "invoiceDate"
  | "dueDate"
  | "poNumber"
  | "grReference"
  | "lineQty"
  | "linePrice"
  | "net"
  | "tax"
  | "gross";

const FIELD_TO_REGION: Partial<Record<FieldKey, Region>> = {
  vendorName: "vendor",
  bankAccount: "iban",
  invoiceNumber: "invoiceNumber",
  invoiceDate: "invoiceDate",
  dueDate: "dueDate",
  poNumber: "poNumber",
  grNumber: "grReference",
  quantity: "lineQty",
  unitPrice: "linePrice",
  netAmount: "net",
  taxCode: "tax",
  grossAmount: "gross",
};

type MarkInfo = { tone: "error" | "warning"; reason?: string };

function useMarks(c: ApCase): Partial<Record<Region, MarkInfo>> {
  const marks: Partial<Record<Region, MarkInfo>> = {};
  for (const f of c.fields) {
    const region = FIELD_TO_REGION[f.key];
    if (!region || f.status === "ok") continue;
    marks[region] = { tone: f.isSuspected ? "error" : "warning", reason: f.reason };
  }
  return marks;
}

function Mark({ info, children }: { info?: MarkInfo; children: ReactNode }) {
  if (!info) return <>{children}</>;
  return (
    <mark className={cn("dgem-doc-mark", `dgem-doc-mark--${info.tone}`)} title={info.reason}>
      {children}
    </mark>
  );
}

/** "PDF-like" rendering of the shared invoice template with suspected regions highlighted. */
export function InvoiceDocument({ c }: { c: ApCase }) {
  const inv = c.invoice;
  const totals = invoiceTotals(inv);
  const marks = useMarks(c);
  const block = c.fields.find((f) => f.key === "paymentBlock");
  const blocked = block && block.value !== "None";
  const money = (n: number) => formatMoney(n, inv.currency);

  return (
    <article className="dgem-invoice-paper relative mx-auto w-full max-w-[640px] p-8" aria-label={`${inv.documentType} ${inv.invoiceNumber}`}>
      {blocked && (
        <div
          className="absolute right-8 top-32 rotate-[-8deg] rounded border-2 border-red px-3 py-1 text-small font-medium uppercase tracking-widest text-red-700"
          aria-label={`ERP status: ${block.value}`}
        >
          ERP: {block.value}
        </div>
      )}

      <header className="flex items-start justify-between gap-6">
        <div>
          <Mark info={marks.vendor}>
            <div className="text-h3 font-medium">{inv.vendor.name}</div>
          </Mark>
          {inv.vendor.addressLines.map((l) => (
            <div key={l}>{l}</div>
          ))}
          <div>VAT ID {inv.vendor.vatId}</div>
          <div>{inv.vendor.email}</div>
        </div>
        <div className="text-right">
          <div className="text-h2 font-light uppercase tracking-widest">{inv.documentType}</div>
          <dl className="mt-2 grid grid-cols-[auto_auto] justify-end gap-x-3">
            <dt className="text-grey-500">Number</dt>
            <dd className="font-medium">
              <Mark info={marks.invoiceNumber}>{inv.invoiceNumber}</Mark>
            </dd>
            <dt className="text-grey-500">Date</dt>
            <dd>
              <Mark info={marks.invoiceDate}>{formatDate(inv.invoiceDate)}</Mark>
            </dd>
            <dt className="text-grey-500">Due</dt>
            <dd>
              <Mark info={marks.dueDate}>{formatDate(inv.dueDate)}</Mark>
            </dd>
          </dl>
        </div>
      </header>

      <section className="mt-8 grid grid-cols-2 gap-6">
        <div>
          <div className="text-grey-500">Bill to</div>
          <div className="font-medium">{inv.billTo.name}</div>
          {inv.billTo.addressLines.map((l) => (
            <div key={l}>{l}</div>
          ))}
          <div>VAT ID {inv.billTo.vatId}</div>
        </div>
        <dl className="grid grid-cols-[auto_1fr] content-start gap-x-3">
          <dt className="text-grey-500">PO number</dt>
          <dd>
            <Mark info={marks.poNumber}>{inv.poNumber}</Mark>
          </dd>
          <dt className="text-grey-500">GR / SES ref.</dt>
          <dd>
            <Mark info={marks.grReference}>{inv.grReference}</Mark>
          </dd>
          <dt className="text-grey-500">Terms</dt>
          <dd>{inv.paymentTerms}</dd>
        </dl>
      </section>

      <table className="mt-8 w-full border-collapse">
        <thead>
          <tr className="border-b border-grey-300 text-left text-grey-500">
            <th className="py-2 font-medium">Description</th>
            <th className="py-2 text-right font-medium">Qty</th>
            <th className="py-2 text-right font-medium">Unit price</th>
            <th className="py-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody>
          {inv.lines.map((l, i) => (
            <tr key={l.description} className="border-b border-grey-200 align-top">
              <td className="py-2 pr-4">{l.description}</td>
              <td className="whitespace-nowrap py-2 text-right tabular-nums">
                <Mark info={i === 0 ? marks.lineQty : undefined}>
                  {formatNumber(l.quantity, 0)} {l.uom}
                </Mark>
              </td>
              <td className="whitespace-nowrap py-2 text-right tabular-nums">
                <Mark info={i === 0 ? marks.linePrice : undefined}>{formatNumber(l.unitPrice, l.unitPrice < 1 ? 4 : 2)}</Mark>
              </td>
              <td className="whitespace-nowrap py-2 text-right tabular-nums">{money(l.quantity * l.unitPrice)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="ml-auto mt-4 grid w-64 grid-cols-[1fr_auto] gap-x-4 gap-y-1 tabular-nums">
        <dt className="text-grey-500">Net</dt>
        <dd className="text-right">
          <Mark info={marks.net}>{money(totals.net)}</Mark>
        </dd>
        <dt className="text-grey-500">VAT {Math.round(inv.taxRate * 100)}%</dt>
        <dd className="text-right">
          <Mark info={marks.tax}>{money(totals.tax)}</Mark>
        </dd>
        <dt className="border-t border-grey-300 pt-1 font-medium">Total {inv.currency}</dt>
        <dd className="border-t border-grey-300 pt-1 text-right font-medium">
          <Mark info={marks.gross}>{money(totals.gross)}</Mark>
        </dd>
      </dl>

      <footer className="mt-8 flex flex-col gap-1 border-t border-grey-200 pt-4">
        <div>
          Pay to IBAN{" "}
          <Mark info={marks.iban}>
            <span className="font-medium">{inv.vendor.iban}</span>
          </Mark>
        </div>
        {inv.notes && <div>{inv.notes}</div>}
        <div className="mt-2 text-grey-500">Mock document rendered from a shared template for this demo. Not a real invoice.</div>
      </footer>
    </article>
  );
}
