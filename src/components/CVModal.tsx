import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import { ChevronLeft, ChevronRight, Download, FileText, X } from "lucide-react";
import cv from "../assets/Subhasish-Bose-CV.pdf";
import worker from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import "./CVModal.css";

export const CVModal = () => {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="line"
        aria-haspopup="dialog"
        onClick={() => {
          ref.current?.showModal();
          setOpen(true);
        }}
      >
        View CV <FileText size={17} aria-hidden />
      </button>
      <dialog
        ref={ref}
        className="cv"
        aria-labelledby="cv-title"
        onClose={() => setOpen(false)}
      >
        <div className="cv-bar">
          <strong id="cv-title">
            CV <span className="hidden sm:inline">— Subhasish Bose</span>
          </strong>
          <a
            href={cv}
            download="Subhasish-Bose-CV.pdf"
            className="flex gap-2 items-center ml-auto"
          >
            <Download size={18} /> Download
          </a>
          <button aria-label="Close CV" onClick={() => ref.current?.close()}>
            <X />
          </button>
        </div>
        {open && <Preview />}
      </dialog>
    </>
  );
};

const Preview = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy>();
  const [page, setPage] = useState(1);
  const [error, fail] = useState(false);
  const [text, setText] = useState("");
  useEffect(() => {
    let active = true;
    let destroy = () => {};
    import("pdfjs-dist/legacy/build/pdf.mjs")
      .then((lib) => {
        if (!active) return;
        lib.GlobalWorkerOptions.workerSrc = worker;
        const task = lib.getDocument({ url: cv });
        destroy = () => {
          void task.destroy();
        };
        return task.promise.then((doc) => {
          if (active) setPdf(doc);
        });
      })
      .catch((err) => {
        console.error(err.message);
        if (active) fail(true);
      });
    return () => {
      active = false;
      destroy();
    };
  }, []);
  useEffect(() => {
    if (!pdf) return;
    let active = true,
      task: RenderTask | undefined;
    setText("");
    pdf
      .getPage(page)
      .then(async (sheet) => {
        const el = canvas.current;
        if (!active || !el) return;
        const viewport = sheet.getViewport({ scale: 2.5 });
        el.width = viewport.width;
        el.height = viewport.height;
        task = sheet.render({ canvas: el, viewport });
        await task.promise;
        const content = await sheet.getTextContent();
        if (active)
          setText(
            content.items
              .map((item) => ("str" in item ? item.str : ""))
              .join(" "),
          );
      })
      .catch((err) => {
        console.error(err.message);
        if (active) fail(true);
      });
    return () => {
      active = false;
      task?.cancel();
    };
  }, [pdf, page]);
  return (
    <>
      <div className="cv-sheet" key={page}>
        {error ? (
          <p role="alert">Preview unavailable. Use Download to read the PDF.</p>
        ) : (
          <>
            {!text && <p role="status">Loading CV…</p>}
            <canvas ref={canvas} hidden={!text} aria-hidden="true" />
            <p className="sr-only">{text}</p>
          </>
        )}
      </div>
      {pdf && !error && (
        <div className="cv-bar justify-center">
          <button
            disabled={page === 1}
            aria-label="Previous page"
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft />
          </button>
          <label>
            Page{" "}
            <select
              aria-label="Go to page"
              value={page}
              onChange={(e) => setPage(Number(e.target.value))}
            >
              {Array.from({ length: pdf.numPages }, (_, i) => (
                <option key={i}>{i + 1}</option>
              ))}
            </select>{" "}
            of {pdf.numPages}
          </label>
          <button
            disabled={page === pdf.numPages}
            aria-label="Next page"
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
};
