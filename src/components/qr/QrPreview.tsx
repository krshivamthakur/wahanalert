"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, Copy, Check, Printer } from "lucide-react";

interface QrPreviewProps {
  token: string;
  displayName: string;
  subtitle?: string;
  category?: string;
  fgColor?: string;
  size?: number;
  showActions?: boolean;
}

export function QrPreview({
  token,
  displayName,
  subtitle,
  category,
  fgColor = "#0f172a",
  size = 200,
  showActions = true,
}: QrPreviewProps) {
  const [dataUrl, setDataUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const scanPath = `/scan/${encodeURIComponent(token)}`;

  useEffect(() => {
    const scanUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${scanPath}`
        : `https://wahanalert.in${scanPath}`;

    QRCode.toDataURL(scanUrl, {
      width: size,
      margin: 2,
      color: { dark: fgColor, light: "#ffffff" },
    })
      .then(setDataUrl)
      .catch(() => setDataUrl(""));
  }, [scanPath, size, fgColor]);

  async function handleCopy() {
    if (typeof window === "undefined") return;
    await navigator.clipboard.writeText(`${window.location.origin}${scanPath}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {category && (
        <span className="rounded-full bg-slate-900 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
          {category} QR
        </span>
      )}

      {dataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={dataUrl}
          alt={`QR code for ${displayName}`}
          width={size}
          height={size}
          className="rounded-xl border border-slate-100"
        />
      ) : (
        <div
          style={{ width: size, height: size }}
          className="flex items-center justify-center rounded-xl bg-slate-100 text-xs text-slate-400"
        >
          Generating QR…
        </div>
      )}

      <div className="text-center">
        <p className="text-base font-bold text-slate-900">{displayName || "Untitled QR"}</p>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        <p className="mt-1 font-mono text-xs text-slate-400">{token}</p>
      </div>

      {showActions && dataUrl && (
        <div className="flex flex-wrap justify-center gap-2 pt-1">
          <a
            href={dataUrl}
            download={`${token}.png`}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
          >
            <Download className="h-3.5 w-3.5" />
            PNG
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy Link"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5" />
            Print
          </button>
        </div>
      )}
    </div>
  );
}
