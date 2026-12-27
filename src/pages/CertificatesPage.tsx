import { useEffect, useState } from "react";
import { Award, ExternalLink, FileText, Loader2 } from "lucide-react";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { PdfPreviewModal, PdfThumbnail } from "@/components/PdfViewer";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  pdfUrl?: string;
  description?: string;
};

const DEFAULT_CERTIFICATES: Certificate[] = [
  {
    title: "IEI Hack to Future 2024",
    issuer: "Hackathon",
    date: "2024",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/hackathons/IEI_hacktofuture_2024.pdf",
  },
  {
    title: "CodeFiesta 2024",
    issuer: "Hackathon",
    date: "2024",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/hackathons/codefiesta_2024.pdf",
  },
  {
    title: "TCE Hackathon 2023",
    issuer: "Thiagarajar College of Engineering",
    date: "2023",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/hackathons/tce_2023.pdf",
  },
  {
    title: "TCE Hackathon 2024",
    issuer: "Thiagarajar College of Engineering",
    date: "2024",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/hackathons/tce_2024.pdf",
  },
  {
    title: "Technisium 2023",
    issuer: "Hackathon",
    date: "2023",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/hackathons/technisium_certificate_2023.pdf",
  },
  {
    title: "Claude Code 101",
    issuer: "Anthropic",
    date: "2026",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/technical/anthropic/claude-academy-badge-claude-code-101.pdf",
  },
  {
    title: "Introduction to Claude Cowork",
    issuer: "Anthropic",
    date: "2026",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/technical/anthropic/claude-academy-badge-introduction-to-claude-cowork.pdf",
  },
  {
    title: "Introduction to Claude",
    issuer: "Anthropic",
    date: "2026",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/technical/anthropic/claude-academy-badge-introduction-to-claude-tag.pdf",
  },
  {
    title: "Data Analytics Essentials",
    issuer: "HPE",
    date: "2026",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/technical/hpe/da_essential.pdf",
  },
  {
    title: "HPE Certificate",
    issuer: "HPE",
    date: "2026",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/technical/hpe/hpe.pdf",
  },
  {
    title: "Networking Basics",
    issuer: "HPE",
    date: "2026",
    pdfUrl:
      "https://raw.githubusercontent.com/AumPauskar/repo-media/main/github.io/technical/hpe/networking_basics.pdf",
  },
];

// Point this to the raw JSON file in your certificates repository
const CERTIFICATES_DATA_URL =
  "https://raw.githubusercontent.com/AumPauskar/certificates/main/certificates.json";

export function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>(DEFAULT_CERTIFICATES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPdf, setSelectedPdf] = useState<Certificate | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCertificates() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(CERTIFICATES_DATA_URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Failed to fetch certificates (${response.status})`);
        }
        const data: Certificate[] = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          const externalUrls = new Set(
            data.map((certificate) => certificate.pdfUrl ?? certificate.credentialUrl)
          );
          const uniqueDefaults = DEFAULT_CERTIFICATES.filter(
            (certificate) =>
              !externalUrls.has(certificate.pdfUrl) &&
              !externalUrls.has(certificate.credentialUrl)
          );
          setCertificates([...uniqueDefaults, ...data]);
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        // The built-in entries remain visible when the optional JSON repository is unavailable.
      } finally {
        setLoading(false);
      }
    }

    fetchCertificates();
    return () => controller.abort();
  }, []);

  const getPdfUrl = (cert: Certificate) => {
    if (cert.pdfUrl) return cert.pdfUrl;
    if (cert.credentialUrl?.toLowerCase().includes(".pdf")) {
      return cert.credentialUrl;
    }
    return null;
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 py-14">
      <div className="mb-12 space-y-3 text-center">
        <span className="inline-block rounded-full border border-neutral-200 dark:border-white/[0.14] bg-white/70 dark:bg-neutral-900/70 px-3.5 py-1 text-xs font-medium text-cyan-600 dark:text-cyan-400">
          Credentials
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Certificates
        </h1>
        <p className="mx-auto max-w-2xl text-base text-muted-foreground">
          Certifications and credentials earned along my learning journey.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
          <Loader2 className="mb-3 h-8 w-8 animate-spin text-cyan-500" />
          <p className="text-sm">Loading certificates from repository...</p>
        </div>
      ) : error ? (
        <CardSpotlight className="mx-auto max-w-xl text-center py-12">
          <Award className="mx-auto mb-4 h-12 w-12 text-muted-foreground opacity-60" />
          <p className="text-lg font-medium text-destructive">{error}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Check that{" "}
            <code className="text-foreground">CERTIFICATES_DATA_URL</code> in{" "}
            <code className="text-foreground">src/pages/CertificatesPage.tsx</code>{" "}
            points to a valid JSON file.
          </p>
        </CardSpotlight>
      ) : certificates.length === 0 ? (
        <CardSpotlight className="mx-auto max-w-xl text-center py-12">
          <Award className="mx-auto mb-4 h-12 w-12 text-muted-foreground opacity-60" />
          <p className="text-lg font-medium">No certificates found.</p>
        </CardSpotlight>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => {
            const pdfUrl = getPdfUrl(cert);

            return (
              <CardSpotlight
                key={`${cert.title}-${index}`}
                className="flex flex-col justify-between"
              >
                <div>
                  {pdfUrl ? (
                    <button
                      type="button"
                      onClick={() => setSelectedPdf(cert)}
                      className="group mb-4 block h-52 w-full overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 text-left transition-colors hover:border-cyan-500/50 dark:border-white/[0.14] dark:bg-neutral-950"
                      aria-label={`Preview ${cert.title}`}
                    >
                      <PdfThumbnail url={pdfUrl} title={cert.title} />
                    </button>
                  ) : (
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 border border-cyan-500/20">
                      <Award className="h-6 w-6 text-cyan-500" />
                    </div>
                  )}
                  <h2 className="text-xl font-bold tracking-tight">
                    {cert.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {cert.issuer} • {cert.date}
                  </p>
                  {cert.description && (
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {cert.description}
                    </p>
                  )}
                </div>

                {(pdfUrl || cert.credentialUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3 pt-2">
                    {pdfUrl && (
                      <HoverBorderGradient
                        as="button"
                        type="button"
                        onClick={() => setSelectedPdf(cert)}
                        className="px-4 py-2 text-xs"
                      >
                        <span>View PDF</span>
                        <FileText className="h-3.5 w-3.5" />
                      </HoverBorderGradient>
                    )}
                    {cert.credentialUrl && cert.credentialUrl !== pdfUrl && (
                      <HoverBorderGradient
                        as="a"
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-xs"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </HoverBorderGradient>
                    )}
                  </div>
                )}
              </CardSpotlight>
            );
          })}
        </div>
      )}

      {selectedPdf && getPdfUrl(selectedPdf) && (
        <PdfPreviewModal
          url={getPdfUrl(selectedPdf)!}
          title={selectedPdf.title}
          issuer={selectedPdf.issuer}
          onClose={() => setSelectedPdf(null)}
        />
      )}
    </div>
  );
}
