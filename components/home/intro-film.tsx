"use client"; // showModal(), odak yönetimi ve iframe'i yalnızca açıkken basmak için ref + state gerekiyor.

import { useRef, useState } from "react";

const embedUrl = "https://www.youtube-nocookie.com/embed/fRSTuiXifJ4?autoplay=1&rel=0";

export function IntroFilm() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  function openFilm() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  // Üç kapatma yolu da dialog'un close olayından geçer.
  function handleClose() {
    setOpen(false);
    // Safari tıklanan düğmeye odak vermez, bu yüzden tarayıcının odağı geri vermesine güvenmiyoruz.
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={openFilm}
        className="action-link cursor-pointer"
      >
        {/* U+FE0E: telefonlarda ▶ emoji olarak çizilmesin. */}
        <span aria-hidden="true">{"▶\uFE0E"}</span> Tanıtım filmi
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="tanitim-filmi-baslik"
        onClose={handleClose}
        onClick={(event) => {
          // İçerik dialog'u tamamen kaplar: hedef dialog'un kendisiyse karartmaya tıklanmıştır.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto w-[min(100vw-2rem,60rem,(100dvh-7rem)*16/9)] max-w-none overflow-hidden rounded-2xl bg-surface text-foreground backdrop:bg-overlay"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <h2 id="tanitim-filmi-baslik" className="font-semibold">Tanıtım filmi</h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="action-link cursor-pointer"
          >
            Kapat <span aria-hidden="true">✕</span>
          </button>
        </div>
        <div className="aspect-video bg-background">
          {open && (
            <iframe
              src={embedUrl}
              title="Yusuf Gürkan tanıtım filmi (YouTube video oynatıcı)"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="size-full"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
