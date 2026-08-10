'use client';

import { QRCodeSVG } from 'qrcode.react';

interface StoreQRCodeProps {
  slug: string;
}

export default function StoreQRCode({ slug }: StoreQRCodeProps) {
  // Uses active window origin or falls back to production domain
  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'https://your-domain.vercel.app';
  const storeUrl = `${baseUrl}/r/${slug}`;

  const downloadQR = () => {
    const svg = document.getElementById('store-qr-code');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `${slug}-review-qr.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      }
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  return (
    <div className="flex flex-col items-center bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center">
      <h3 className="text-lg font-bold text-white mb-1">Your Table Standee QR</h3>
      <p className="text-xs text-slate-400 mb-4">Print this QR code for tables, counters, or receipts.</p>

      <div className="bg-white p-4 rounded-xl shadow-lg mb-4">
        <QRCodeSVG
          id="store-qr-code"
          value={storeUrl}
          size={180}
          level="H"
          includeMargin={false}
        />
      </div>

      <p className="text-xs text-emerald-400 font-mono mb-4 break-all max-w-xs">{storeUrl}</p>

      <button
        onClick={downloadQR}
        className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs py-2 px-4 rounded-lg border border-slate-700 transition-all flex items-center justify-center gap-2"
      >
        📥 Download Print-Ready PNG
      </button>
    </div>
  );
}