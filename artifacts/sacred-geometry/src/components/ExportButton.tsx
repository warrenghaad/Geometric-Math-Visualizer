import React, { useCallback } from 'react';
import { Download } from 'lucide-react';

interface ExportButtonProps {
  svgRef: React.RefObject<SVGSVGElement | null>;
  filename?: string;
}

export function ExportButton({ svgRef, filename = 'sacred-geometry' }: ExportButtonProps) {
  const exportSVG = useCallback(() => {
    if (!svgRef.current) return;
    const svgElement = svgRef.current.cloneNode(true) as SVGSVGElement;
    svgElement.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }, [svgRef, filename]);

  const exportPNG = useCallback(() => {
    if (!svgRef.current) return;
    const svgElement = svgRef.current.cloneNode(true) as SVGSVGElement;
    svgElement.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

    const bbox = svgRef.current.getBoundingClientRect();
    const width = Math.max(bbox.width, 1200);
    const height = Math.max(bbox.height, 1200);

    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const encoder = new TextEncoder();
    const bytes = encoder.encode(svgString);
    let binary = '';
    bytes.forEach(b => { binary += String.fromCharCode(b); });
    const encodedData = btoa(binary);
    const dataUrl = `data:image/svg+xml;base64,${encodedData}`;

    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width * 2;
      canvas.height = height * 2;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = '#0a0e1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const pngUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = `${filename}.png`;
      a.click();
    };
    img.onerror = () => {
      console.error('Failed to render SVG to PNG');
    };
    img.src = dataUrl;
  }, [svgRef, filename]);

  return (
    <div className="flex gap-2">
      <button
        onClick={exportSVG}
        className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
      >
        <Download className="w-4 h-4" />
        SVG
      </button>
      <button
        onClick={exportPNG}
        className="inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
      >
        <Download className="w-4 h-4" />
        PNG
      </button>
    </div>
  );
}
