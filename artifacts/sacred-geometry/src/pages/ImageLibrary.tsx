import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { NavBar } from '@/components/NavBar';
import { Library, Upload, Search, Layers, Trash2, ExternalLink, ImageOff } from 'lucide-react';

interface LibraryImage {
  id: string;
  url: string;
  thumbnailUrl?: string;
  title?: string;
  source?: string;
  sourceUrl?: string;
  license?: string;
  author?: string;
  query?: string;
}

const STORAGE_KEY = 'sacred-geometry-image-library';

function loadLibrary(): LibraryImage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLibrary(images: LibraryImage[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(images));
  } catch {
    /* ignore quota errors */
  }
}

function normalizeRecords(data: unknown): LibraryImage[] {
  let records: any[] = [];
  if (Array.isArray(data)) {
    records = data;
  } else if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    const candidate =
      obj.savedImages ??
      obj.saved_images ??
      obj.mediaAssets ??
      obj.media_assets ??
      obj.images ??
      obj.assets ??
      obj.data ??
      obj.results;
    if (Array.isArray(candidate)) records = candidate;
  }

  const out: LibraryImage[] = [];
  for (const rec of records) {
    if (!rec || typeof rec !== 'object') continue;
    const r = rec as Record<string, any>;
    const url = r.url ?? r.imageUrl ?? r.image_url ?? r.src;
    if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) continue;
    out.push({
      id: String(r.id ?? url),
      url,
      thumbnailUrl: r.thumbnailUrl ?? r.thumbnail_url ?? undefined,
      title: r.title ?? r.name ?? undefined,
      source: r.source ?? undefined,
      sourceUrl: r.sourceUrl ?? r.source_url ?? undefined,
      license: r.license ?? undefined,
      author: r.author ?? undefined,
      query: r.query ?? undefined,
    });
  }
  return out;
}

export default function ImageLibrary() {
  const [, navigate] = useLocation();
  const [images, setImages] = useState<LibraryImage[]>(() => loadLibrary());
  const [search, setSearch] = useState('');
  const [importError, setImportError] = useState<string | null>(null);
  const [importInfo, setImportInfo] = useState<string | null>(null);
  const [failedIds, setFailedIds] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveLibrary(images);
  }, [images]);

  const importJson = useCallback(
    async (file: File) => {
      setImportError(null);
      setImportInfo(null);
      if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') {
        setImportError('Please choose a .json file exported from the research project.');
        return;
      }
      if (file.size > 20 * 1024 * 1024) {
        setImportError('That file is too large (over 20 MB).');
        return;
      }
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        const incoming = normalizeRecords(data);
        if (incoming.length === 0) {
          setImportError('No images with valid URLs were found in that file.');
          return;
        }
        setImages((prev) => {
          const seen = new Map(prev.map((img) => [img.url, img]));
          let added = 0;
          for (const img of incoming) {
            if (!seen.has(img.url)) {
              seen.set(img.url, img);
              added++;
            }
          }
          setImportInfo(
            `Imported ${incoming.length} image${incoming.length === 1 ? '' : 's'}, ${added} new.`,
          );
          return Array.from(seen.values());
        });
      } catch {
        setImportError('That file could not be read as JSON.');
      }
    },
    [],
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) importJson(file);
      e.target.value = '';
    },
    [importJson],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files?.[0];
      if (file) importJson(file);
    },
    [importJson],
  );

  const removeImage = useCallback((id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setImages([]);
    setImportInfo(null);
  }, []);

  const sendToDecompose = useCallback(
    (url: string) => {
      navigate(`/decompose?image=${encodeURIComponent(url)}`);
    },
    [navigate],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return images;
    return images.filter((img) =>
      [img.title, img.source, img.author, img.query, img.license]
        .filter(Boolean)
        .some((field) => (field as string).toLowerCase().includes(q)),
    );
  }, [images, search]);

  return (
    <div className="min-h-screen bg-background pt-14">
      <NavBar />

      <div className="max-w-screen-xl mx-auto px-4 md:px-6 py-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-6"
        >
          <h1 className="text-3xl md:text-4xl font-display text-foreground mb-1">Image Library</h1>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            Import curated geometry from the research archive, then send any piece into the
            Decomposition Studio to break it down and learn to draw it
          </p>
        </motion.div>

        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="rounded-2xl border-2 border-dashed border-border hover:border-primary/40 transition-colors bg-white/[0.02] p-5 mb-6"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Upload className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-foreground">Import a research export</p>
                <p className="text-xs text-muted-foreground/70">
                  Drop a .json file here, or click to choose one
                </p>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 rounded-xl border border-primary bg-primary/10 text-primary font-serif uppercase tracking-widest text-xs hover:bg-primary/20 transition-colors"
            >
              Choose File
            </button>
          </div>
          {importError && (
            <p className="mt-3 text-xs text-red-400 border border-red-700/40 bg-red-900/20 rounded-lg px-3 py-2">
              {importError}
            </p>
          )}
          {importInfo && (
            <p className="mt-3 text-xs text-primary/90 border border-primary/30 bg-primary/10 rounded-lg px-3 py-2">
              {importInfo}
            </p>
          )}
        </div>

        {images.length > 0 && (
          <div className="flex items-center gap-3 mb-5">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, source, author..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/40"
              />
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {filtered.length} / {images.length}
            </span>
            <button
              onClick={clearAll}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-red-400 transition-colors px-2 py-2"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear all</span>
            </button>
          </div>
        )}

        {images.length === 0 ? (
          <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-12 flex flex-col items-center justify-center text-center">
            <Library className="w-10 h-10 text-primary/25 mb-4" />
            <h3 className="font-serif text-foreground/50 mb-2">Your library is empty</h3>
            <p className="text-xs text-muted-foreground/50 max-w-sm leading-relaxed">
              Export your saved images from the research archive as a JSON file, then import it here.
              Each image becomes ready to decompose and draw.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((img) => {
              const failed = failedIds.has(img.id);
              return (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="group rounded-xl overflow-hidden bg-white/[0.02] border border-white/[0.08] flex flex-col"
                >
                  <div className="relative aspect-square bg-black/30 flex items-center justify-center overflow-hidden">
                    {failed ? (
                      <div className="flex flex-col items-center text-muted-foreground/40 text-[10px] gap-1 p-2 text-center">
                        <ImageOff className="w-6 h-6" />
                        Image unavailable
                      </div>
                    ) : (
                      <img
                        src={img.thumbnailUrl || img.url}
                        alt={img.title || 'Library image'}
                        loading="lazy"
                        onError={() =>
                          setFailedIds((prev) => {
                            const next = new Set(prev);
                            next.add(img.id);
                            return next;
                          })
                        }
                        className="w-full h-full object-cover"
                      />
                    )}
                    <button
                      onClick={() => removeImage(img.id)}
                      title="Remove from library"
                      className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 text-muted-foreground hover:text-red-400 border border-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="p-3 flex flex-col gap-2 flex-1">
                    <div className="min-h-[2.5rem]">
                      <p className="text-xs text-foreground line-clamp-2 leading-snug">
                        {img.title || 'Untitled'}
                      </p>
                      {(img.source || img.author) && (
                        <p className="text-[10px] text-muted-foreground/60 mt-0.5 line-clamp-1">
                          {[img.author, img.source].filter(Boolean).join(' · ')}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-auto">
                      <button
                        onClick={() => sendToDecompose(img.url)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg border border-primary/40 bg-primary/10 text-primary text-[11px] hover:bg-primary/20 transition-colors"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        Decompose
                      </button>
                      <a
                        href={img.sourceUrl || img.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open source"
                        className="w-8 h-[30px] rounded-lg border border-white/10 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors flex items-center justify-center"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
