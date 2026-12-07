import { X } from "lucide-react";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";

const EXIT_MS = 150;
const FOCUSABLE = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  subtitle?: ReactNode;
  variant?: "standard" | "wide" | "confirm";
  footer?: ReactNode;
  children: ReactNode;
  bodyClassName?: string;
  /** Absolutely positioned inside the header (e.g. a control centred between two panes). */
  headerAccessory?: ReactNode;
  /** Style for the title block, e.g. to keep a long title clear of the accessory. */
  titleStyle?: CSSProperties;
}

/** AGEM modal: portal, two-phase exit animation, Escape, scroll lock and focus trap. */
export function Modal({ open, onClose, title, subtitle, variant = "standard", footer, children, bodyClassName, headerAccessory, titleStyle }: ModalProps) {
  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (open) {
      setMounted(true);
      setClosing(false);
      return;
    }
    if (!mounted) return;
    setClosing(true);
    const t = setTimeout(() => {
      setMounted(false);
      setClosing(false);
    }, EXIT_MS);
    return () => clearTimeout(t);
  }, [open, mounted]);

  useEffect(() => {
    if (!mounted) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("[data-autofocus]") ?? panelRef.current;
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      // Portals append in open order, so the last live overlay is the topmost modal.
      const live = document.querySelectorAll(".dgem-modal-overlay:not(.dgem-modal-closing)");
      if (live[live.length - 1] !== overlayRef.current) return;
      if (e.key === "Escape") {
        e.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const firstNode = nodes[0];
      const lastNode = nodes[nodes.length - 1];
      if (!firstNode || !lastNode) return;
      if (e.shiftKey && document.activeElement === firstNode) {
        e.preventDefault();
        lastNode.focus();
      } else if (!e.shiftKey && document.activeElement === lastNode) {
        e.preventDefault();
        firstNode.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={overlayRef}
      className={cn("dgem-modal-overlay", closing && "dgem-modal-closing")}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          "dgem-modal outline-none",
          variant === "wide" && "dgem-modal--wide",
          variant === "confirm" && "dgem-modal--confirm",
        )}
      >
        <div className="dgem-modal-header relative">
          <div className="min-w-0" style={titleStyle}>
            <h2 id={titleId} className="text-h2 font-medium">
              {title}
            </h2>
            {subtitle && <div className="mt-1 text-body text-muted-foreground">{subtitle}</div>}
          </div>
          {headerAccessory}
          <button type="button" onClick={onClose} className="dgem-btn dgem-btn-sm dgem-btn--icon dgem-btn--ghost" aria-label="Close">
            <X size={14} />
          </button>
        </div>
        <div className={cn("dgem-modal-body", bodyClassName)}>{children}</div>
        {footer && <div className="dgem-modal-footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
