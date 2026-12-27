import { useCallback, useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import type {
  PDFDocumentLoadingTask,
  PDFDocumentProxy,
  RenderTask,
} from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import {
  AlertCircle,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

// Cache raw PDF bytes per URL so opening the modal reuses what the card preview already fetched.
const pdfBytesCache = new Map<string, Promise<ArrayBuffer>>();

function fetchPdfBytes(url: string): Promise<ArrayBuffer> {
  const cached = pdfBytesCache.get(url);
  if (cached) return cached;

  const request = fetch(url)
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`Failed to load PDF (${response.status})`);
      }
      return response.arrayBuffer();
    })
    .catch((err) => {
      // Remove failed entries so subsequent attempts can retry cleanly.
      pdfBytesCache.delete(url);
      throw err;
    });

  pdfBytesCache.set(url, request);
  return request;
}

function getPdfFilename(url: string, title: string): string {
  try {
    const pathname = new URL(url).pathname;
    const segment = pathname.split("/").pop();
    if (segment && segment.toLowerCase().endsWith(".pdf")) {
      return decodeURIComponent(segment);
    }
  } catch {
    // Fall back to a filename derived from the title.
  }

  const sanitized = title
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return `${sanitized || "certificate"}.pdf`;
}

function isCancelledError(err: unknown): boolean {
  return (
    err instanceof Error &&
    (err.name === "RenderingCancelledException" ||
      err.message.toLowerCase().includes("rendering cancelled"))
  );
}

function createPdfBlobUrl(bytes: ArrayBuffer): string {
  const blob = new Blob([bytes], { type: "application/pdf" });
  return URL.createObjectURL(blob);
}

interface PdfThumbnailProps {
  url: string;
  title: string;
}

export function PdfThumbnail({ url, title }: PdfThumbnailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;

    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | null = null;
    let renderTask: RenderTask | null = null;

    setStatus("loading");

    async function renderFirstPage() {
      try {
        const bytes = await fetchPdfBytes(url);
        if (cancelled) return;

        // Pass a copy because PDF.js transfers the underlying ArrayBuffer to its worker.
        loadingTask = pdfjsLib.getDocument({ data: bytes.slice(0) });
        const pdfDoc = await loadingTask.promise;
        if (cancelled) return;

        const page = await pdfDoc.getPage(1);
        if (cancelled) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = Math.max(container.clientWidth || 320, 240);
        const cssScale = targetWidth / baseViewport.width;
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: cssScale * outputScale });

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        renderTask = page.render({ canvas, viewport });
        await renderTask.promise;
        if (!cancelled) {
          setStatus("ready");
        }
      } catch (err) {
        if (!cancelled && !isCancelledError(err)) {
          setStatus("error");
        }
      }
    }

    void renderFirstPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();
      if (loadingTask) {
        void loadingTask.destroy();
      }
    };
  }, [shouldLoad, url]);

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full items-start justify-center overflow-hidden bg-neutral-100 dark:bg-neutral-900"
    >
      <canvas
        ref={canvasRef}
        aria-label={`${title} first page preview`}
        className={`h-auto w-full transition-opacity duration-300 ${
          status === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />
      {status === "loading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-6 w-6 animate-spin text-cyan-500" />
          <span className="text-xs">Rendering preview...</span>
        </div>
      )}
      {status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-muted-foreground">
          <FileText className="h-8 w-8 text-cyan-500/70" />
          <span className="text-xs">Click to view PDF</span>
        </div>
      )}
    </div>
  );
}

interface PdfPageCanvasProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  containerWidth: number;
  zoom: number;
}

function PdfPageCanvas({
  pdfDoc,
  pageNumber,
  containerWidth,
  zoom,
}: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let renderTask: RenderTask | null = null;

    setRendered(false);

    async function renderPage() {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const availableWidth = Math.max(containerWidth - 32, 240);
        const fitWidth = Math.min(availableWidth, 960);
        const cssScale = (fitWidth / baseViewport.width) * zoom;
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);

        const cssViewport = page.getViewport({ scale: cssScale });
        const renderViewport = page.getViewport({
          scale: cssScale * outputScale,
        });

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(cssViewport.width)}px`;
        canvas.style.height = `${Math.floor(cssViewport.height)}px`;

        renderTask = page.render({ canvas, viewport: renderViewport });
        await renderTask.promise;
        if (!cancelled) {
          setRendered(true);
        }
      } catch (err) {
        if (!cancelled && !isCancelledError(err)) {
          setRendered(true);
        }
      }
    }

    void renderPage();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdfDoc, pageNumber, containerWidth, zoom]);

  return (
    <div className="relative flex justify-center">
      <canvas
        ref={canvasRef}
        className={`max-w-none rounded-sm bg-white shadow-lg transition-opacity duration-200 ${
          rendered ? "opacity-100" : "opacity-50"
        }`}
      />
    </div>
  );
}

interface PdfPreviewModalProps {
  url: string;
  title: string;
  issuer: string;
  onClose: () => void;
}

export function PdfPreviewModal({
  url,
  title,
  issuer,
  onClose,
}: PdfPreviewModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(896);
  const [downloading, setDownloading] = useState(false);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth);
      }
    };

    updateWidth();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateWidth);
      return () => window.removeEventListener("resize", updateWidth);
    }

    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: PDFDocumentLoadingTask | null = null;
    let createdBlobUrl: string | null = null;

    setLoading(true);
    setError(null);
    setPdfDoc(null);
    setBlobUrl(null);
    setNumPages(0);
    setZoom(1);

    async function loadPdf() {
      try {
        const bytes = await fetchPdfBytes(url);
        if (cancelled) return;

        createdBlobUrl = createPdfBlobUrl(bytes);
        setBlobUrl(createdBlobUrl);

        // Pass a copy because PDF.js transfers the underlying ArrayBuffer to its worker.
        loadingTask = pdfjsLib.getDocument({ data: bytes.slice(0) });
        const activeDoc = await loadingTask.promise;
        if (cancelled) return;

        setPdfDoc(activeDoc);
        setNumPages(activeDoc.numPages);
        setLoading(false);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to render this PDF inline."
          );
          setLoading(false);
        }
      }
    }

    void loadPdf();

    return () => {
      cancelled = true;
      if (loadingTask) {
        void loadingTask.destroy();
      }
      if (createdBlobUrl) {
        const urlToRevoke = createdBlobUrl;
        // Delay revocation briefly so a newly opened tab has time to read the blob.
        window.setTimeout(() => URL.revokeObjectURL(urlToRevoke), 60_000);
      }
    };
  }, [url]);

  const handleDownload = useCallback(async () => {
    try {
      setDownloading(true);
      const bytes = await fetchPdfBytes(url);
      const blobUrl = createPdfBlobUrl(bytes);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = getPdfFilename(url, title);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      // Fall back to direct URL only when the user explicitly clicks Download.
      const link = document.createElement("a");
      link.href = url;
      link.download = getPdfFilename(url, title);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
    } finally {
      setDownloading(false);
    }
  }, [title, url]);

  const zoomOut = () => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} PDF preview`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold text-white">{title}</p>
            <p className="text-xs text-neutral-400">
              {issuer}
              {numPages > 0 && ` • ${numPages} ${numPages === 1 ? "page" : "pages"}`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {pdfDoc && (
              <div className="hidden items-center gap-1 rounded-lg border border-white/15 p-0.5 sm:flex">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= 0.5}
                  className="rounded-md p-1.5 text-neutral-300 hover:bg-white/10 hover:text-white disabled:opacity-40"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="min-w-[3rem] px-1 text-center text-xs text-neutral-200 hover:text-white"
                  title="Reset zoom"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= 2.5}
                  className="rounded-md p-1.5 text-neutral-300 hover:bg-white/10 hover:text-white disabled:opacity-40"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {blobUrl && (
              <a
                href={blobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs text-white hover:bg-white/10"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Open in tab</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => void handleDownload()}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-medium text-white hover:bg-cyan-500 disabled:opacity-60"
            >
              {downloading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>Download</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-neutral-300 hover:bg-white/10 hover:text-white"
              aria-label="Close PDF preview"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-auto bg-neutral-900 p-4"
        >
          {loading ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-neutral-300">
              <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
              <p className="text-sm">Rendering PDF...</p>
            </div>
          ) : error ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center text-neutral-300">
              <AlertCircle className="h-10 w-10 text-amber-400" />
              <div className="space-y-1">
                <p className="font-medium text-white">
                  Could not preview this PDF inline
                </p>
                <p className="text-xs text-neutral-400">{error}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleDownload()}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-600 px-4 py-2 text-xs font-medium text-white hover:bg-cyan-500"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
            </div>
          ) : pdfDoc ? (
            <div className="flex flex-col items-center gap-4">
              {Array.from({ length: numPages }, (_, i) => i + 1).map(
                (pageNumber) => (
                  <PdfPageCanvas
                    key={pageNumber}
                    pdfDoc={pdfDoc}
                    pageNumber={pageNumber}
                    containerWidth={containerWidth}
                    zoom={zoom}
                  />
                )
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
