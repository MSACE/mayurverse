import { useEffect, useRef } from "react";
import type { Zone } from "../data/zones";
import { PortfolioContent } from "./PortfolioContent";
export function ZoneDialog({
  zone,
  onClose,
  onPortfolio,
  onRamps,
  projectId,
}: {
  projectId?: string;
  zone: Zone;
  onClose: () => void;
  onPortfolio: () => void;
  onRamps: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const el = dialog.current;
    el?.showModal();
    return () => {
      el?.close();
      trigger?.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="zone-dialog"
      aria-labelledby="zone-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            onClose();
        }
      }}
    >
      <div className="dialog-top">
        <span className="eyebrow">MAYURVERSE / {zone.short}</span>
        <button autoFocus aria-label="Close zone details" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="dialog-body">
        <h2 id="zone-title">{zone.name}</h2>
        <p className="zone-description">{zone.description}</p>
        <PortfolioContent
          projectId={projectId}
          zoneId={zone.id}
          onRamps={onRamps}
        />
      </div>
      <div className="dialog-footer">
        <button onClick={onClose}>Back to driving</button>
        <button className="primary-action" onClick={onPortfolio}>
          View portfolio
        </button>
      </div>
    </dialog>
  );
}
