import { ZoomIn } from "lucide-react";
import { cn } from "../../lib/cn";

/** A tiny schematic invoice that opens the full view. Paper stays paper-white in both themes (like the invoice
 *  itself), so it uses constant ink and greys. It is purely drawn: no real data, just the shape of a document with
 *  one table row tinted red to echo the flagged fields beside it. */
export function MiniInvoiceButton({ onOpen, className }: { onOpen: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="View invoice & case data"
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-md bg-white text-dgem-dark-blue shadow-md ring-1 ring-grey-300",
        "transition-[transform,box-shadow] duration-200 ease-out hover:z-10 hover:scale-[1.04] hover:shadow-xl hover:ring-2 hover:ring-dgem-blue",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:hover:scale-100",
        className,
      )}
    >
      <span className="flex flex-1 flex-col gap-2 p-2.5" aria-hidden="true">
        {/* Letterhead: logo block on the left, two address lines on the right. */}
        <span className="flex items-start justify-between">
          <span className="h-3 w-5 rounded-sm bg-dgem-dark-blue" />
          <span className="flex flex-col items-end gap-0.5">
            <span className="h-0.5 w-8 bg-grey-300" />
            <span className="h-0.5 w-6 bg-grey-300" />
          </span>
        </span>
        <span className="h-1 w-10 bg-grey-500" />
        <span className="flex flex-col gap-0.5">
          <span className="h-0.5 w-12 bg-grey-300" />
          <span className="h-0.5 w-9 bg-grey-300" />
        </span>

        {/* Line items. */}
        <span className="mt-1 flex flex-col gap-1">
          <span className="h-1.5 w-full bg-grey-200" />
          {[10, 8, 11].map((w, i) => (
            <span key={i} className="flex items-center justify-between gap-1">
              <span className="h-0.5 bg-grey-300" style={{ width: `${w * 0.25}rem` }} />
              <span className="h-0.5 w-3 bg-grey-300" />
            </span>
          ))}
          <span className="-mx-1 flex items-center justify-between gap-1 bg-red-100 px-1 py-0.5">
            <span className="h-0.5 w-8 bg-red-700" />
            <span className="h-0.5 w-3 bg-red-700" />
          </span>
        </span>

        {/* Total. */}
        <span className="mt-auto flex flex-col items-end gap-0.5 border-t border-grey-300 pt-1.5">
          <span className="h-0.5 w-8 bg-grey-300" />
          <span className="h-1.5 w-11 bg-dgem-dark-blue" />
        </span>
      </span>

      <span className="bg-dgem-dark-blue px-2 py-1.5 text-center text-caption font-medium leading-tight text-white">View invoice &amp; case data</span>

      {/* Zoom cue on hover and keyboard focus. */}
      <span className="pointer-events-none absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-dgem-blue text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        <ZoomIn size={14} aria-hidden="true" />
      </span>
    </button>
  );
}
