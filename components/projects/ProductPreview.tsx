"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { PreviewScreen } from "../../data/project-previews";
import styles from "./ProductPreview.module.css";

export default function ProductPreview({
  screens,
  title,
}: {
  screens: readonly PreviewScreen[];
  title: string;
}) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [actualSize, setActualSize] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const headingId = useId();
  const captionId = useId();
  const screen = screens[selected];

  function selectScreen(index: number) {
    setSelected(index);
    setActualSize(false);
    scrollArea.current?.scrollTo({ top: 0, left: 0 });
  }

  function openPreview(button: HTMLButtonElement) {
    if (!dialog.current || dialog.current.open) return;
    opener.current = button;
    setExpanded(true);
    setActualSize(false);
    dialog.current.showModal();
  }

  function onClose() {
    setExpanded(false);
    setActualSize(false);
    opener.current?.focus({ preventScroll: true });
  }

  return (
    <div className={styles.preview} role="group" aria-label={title}>
      <div className={styles.toolbar}>
        <span className={styles.previewLabel}>Application preview</span>
        <button
          type="button"
          className={styles.expand}
          onClick={(event) => openPreview(event.currentTarget)}
          aria-haspopup="dialog"
        >
          <Maximize2 size={15} aria-hidden="true" />
          Expand
        </button>
      </div>

      <div className={styles.views} role="group" aria-label="Choose application view">
        {screens.map((item, index) => (
          <button
            type="button"
            key={item.src}
            aria-pressed={index === selected}
            onClick={() => selectScreen(index)}
            className={styles.view}
          >
            {item.label}
          </button>
        ))}
      </div>

      <figure className={styles.figure}>
        <button
          type="button"
          className={styles.stage}
          onClick={(event) => openPreview(event.currentTarget)}
          aria-label={`Expand ${screen.title} screenshot`}
          aria-describedby={captionId}
          aria-haspopup="dialog"
        >
          <Image
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            sizes="(max-width: 600px) 90vw, (max-width: 1000px) 85vw, 900px"
            className={`${styles.image} ${screen.height > screen.width ? styles.imagePortrait : ""}`}
          />
        </button>
        <figcaption className={styles.caption} id={captionId} aria-live="polite">
          <strong>{screen.title}</strong>
          <span>{screen.description}</span>
        </figcaption>
      </figure>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={headingId}
        onClose={onClose}
      >
        <div className={styles.dialogHeader}>
          <div>
            <span className={styles.previewLabel}>{title} · Screenshot</span>
            <h2 id={headingId}>{screen.title}</h2>
          </div>
          <button
            type="button"
            className={styles.close}
            onClick={() => dialog.current?.close()}
            aria-label="Close expanded preview"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </div>
        <div className={styles.dialogControls}>
          <div className={styles.navControls} role="group" aria-label="Browse screenshots">
            <button type="button" disabled={selected === 0}
              onClick={() => selectScreen(selected - 1)} aria-label="Previous screenshot">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <span aria-live="polite">{selected + 1} / {screens.length}</span>
            <button type="button" disabled={selected === screens.length - 1}
              onClick={() => selectScreen(selected + 1)} aria-label="Next screenshot">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.navControls}>
            <button type="button" onClick={() => {
              setActualSize(!actualSize);
              scrollArea.current?.scrollTo({ top: 0, left: 0 });
            }}>
              {actualSize ? (screen.height > screen.width ? "Fit to width" : "Fit to screen") : "Actual size"}
            </button>
            <a href={screen.src} target="_blank" rel="noopener noreferrer">
              Original <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          ref={scrollArea}
          className={`${styles.dialogStage} ${actualSize ? styles.actualSize : ""}`}
          tabIndex={0}
          role="region"
          aria-label="Screenshot viewing area"
        >
          {expanded && (
            <Image
              key={screen.src}
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              unoptimized
              className={`${styles.dialogImage} ${screen.height > screen.width ? styles.dialogImagePortrait : ""}`}
            />
          )}
        </div>
        <p className={styles.dialogCaption} aria-live="polite">{screen.description}</p>
      </dialog>
    </div>
  );
}
