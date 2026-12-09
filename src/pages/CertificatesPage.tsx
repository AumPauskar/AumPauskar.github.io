import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Award, ExternalLink, Loader2 } from "lucide-react";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  description?: string;
};

// Point this to the raw JSON file in your certificates repository
const CERTIFICATES_DATA_URL =
  "https://raw.githubusercontent.com/AumPauskar/certificates/main/certificates.json";

export function CertificatesPage() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
        setCertificates(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
        setError(
          err instanceof Error ? err.message : "Failed to load certificates"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchCertificates();
    return () => controller.abort();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold">Certificates</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Certifications and credentials earned along my learning journey.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin mb-3" />
          <p>Loading certificates...</p>
        </div>
      ) : error ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg text-muted-foreground">
          <Award className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium text-destructive">{error}</p>
          <p className="text-sm mt-1">
            Check that <code className="text-foreground">CERTIFICATES_DATA_URL</code> in{" "}
            <code className="text-foreground">src/pages/CertificatesPage.tsx</code>{" "}
            points to a valid JSON file.
          </p>
        </div>
      ) : certificates.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-lg text-muted-foreground">
          <Award className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium">No certificates found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <Card
              key={index}
              className="flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 border-2 hover:border-primary/50"
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{cert.title}</CardTitle>
                <CardDescription className="text-sm mt-1">
                  {cert.issuer} • {cert.date}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {cert.description && (
                  <p className="text-sm text-muted-foreground">{cert.description}</p>
                )}
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >
                    View Credential
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
