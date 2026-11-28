import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, MousePointerClick, Lock, RotateCcw, Video } from "lucide-react";

interface LiveProjectPreviewProps {
  title: string;
  liveUrl?: string;
  embeddable?: boolean;
  fallbackImage?: string;
  timeoutMs?: number;
  hasVideo?: boolean;
  onOpenVideo?: () => void;
}

const VIRTUAL_WIDTH = 1280;
const VIRTUAL_HEIGHT = 720;

export function LiveProjectPreview({
  title,
  liveUrl,
  embeddable = false,
  fallbackImage,
  timeoutMs = 7000,
  hasVideo = false,
  onOpenVideo,
}: LiveProjectPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  const [status, setStatus] = useState<"loading" | "loaded" | "fallback">(
    liveUrl && embeddable ? "loading" : "fallback"
  );
  const [isInteractive, setIsInteractive] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const canEmbed = Boolean(liveUrl && embeddable);

  // Sync status if props change
  useEffect(() => {
    setIsInteractive(false);
    setStatus(canEmbed ? "loading" : "fallback");
  }, [canEmbed, liveUrl]);

  // Scale 1280x720 virtual desktop iframe to fit card width
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      if (el.clientWidth > 0) {
        setScale(el.clientWidth / VIRTUAL_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automatic timeout fallback if iframe hangs or fails silently
  useEffect(() => {
    if (!canEmbed || status !== "loading") return;

    const timer = window.setTimeout(() => {
      setStatus("fallback");
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, [canEmbed, status, timeoutMs, retryKey]);

  const handleRetry = () => {
    setIsInteractive(false);
    setStatus("loading");
    setRetryKey((prev) => prev + 1);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#070B14]">
      {/* macOS Browser Frame Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0B1120]/90 px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
        </div>

        <div className="mx-3 flex-1 truncate rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-0.5 text-center font-mono text-[11px] text-slate-400">
          {liveUrl
            ? liveUrl.replace(/^https?:\/\//, "")
            : `${title.toLowerCase().replace(/\s+/g, "-")}.local`}
        </div>

        <div className="flex items-center gap-1.5">
          {status === "loaded" && (
            <button
              type="button"
              onClick={() => setIsInteractive((prev) => !prev)}
              className={`flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[11px] transition-colors ${
                isInteractive
                  ? "border-cyan-400/40 bg-cyan-500/20 text-cyan-300"
                  : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
              title={
                isInteractive
                  ? "Lock preview scrolling"
                  : "Interact with live app"
              }
            >
              {isInteractive ? (
                <>
                  <Lock className="h-3 w-3" />
                  <span>Lock</span>
                </>
              ) : (
                <>
                  <MousePointerClick className="h-3 w-3" />
                  <span>Interact</span>
                </>
              )}
            </button>
          )}

          {canEmbed && status === "fallback" && (
            <button
              type="button"
              onClick={handleRetry}
              className="flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              title="Retry live preview"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          )}

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} in new tab`}
              className="rounded-md border border-white/10 bg-white/5 p-1 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* 16:9 Viewport */}
      <div
        ref={containerRef}
        className="relative aspect-video w-full overflow-hidden bg-[#070B14]"
      >
        {/* Static Screenshot Fallback */}
        {status === "fallback" && (
          <div className="relative h-full w-full">
            {fallbackImage ? (
              <img
                src={fallbackImage}
                alt={`${title} preview`}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (!img.dataset.fallbackApplied) {
                    img.dataset.fallbackApplied = "true";
                    img.src = "/images/projects/data-viz.png";
                  }
                }}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-mono text-xs text-slate-500">
                Preview unavailable — open live demo
              </div>
            )}

            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              {hasVideo && onOpenVideo && (
                <button
                  type="button"
                  onClick={onOpenVideo}
                  className="flex items-center gap-1.5 rounded-full border border-violet-400/40 bg-[#0B1120]/85 px-3 py-1.5 font-mono text-xs text-violet-300 backdrop-blur-md transition-colors hover:border-violet-400 hover:text-white"
                >
                  <Video className="h-3.5 w-3.5" />
                  Watch Video
                </button>
              )}

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B1120]/85 px-3 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Live App
                </a>
              )}
            </div>
          </div>
        )}

        {/* Loading Shimmer */}
        {canEmbed && status === "loading" && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#0B1120]">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-cyan-400/30 border-t-cyan-400" />
            <span className="font-mono text-xs text-slate-400">
              Booting live preview...
            </span>
          </div>
        )}

        {/* Live Scaled Iframe */}
        {canEmbed && status !== "fallback" && (
          <iframe
            key={retryKey}
            src={liveUrl}
            title={`${title} live preview`}
            loading="lazy"
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("fallback")}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            style={{
              width: `${VIRTUAL_WIDTH}px`,
              height: `${VIRTUAL_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
            className={`border-0 transition-opacity duration-300 ${
              status === "loaded" ? "opacity-100" : "opacity-0"
            } ${isInteractive ? "pointer-events-auto" : "pointer-events-none"}`}
          />
        )}

        {/* Scroll-Protection Overlay when Live & Locked */}
        {status === "loaded" && !isInteractive && (
          <button
            type="button"
            onClick={() => setIsInteractive(true)}
            className="group absolute inset-0 z-10 flex items-end justify-end bg-gradient-to-t from-[#070B14]/70 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-200 hover:opacity-100"
          >
            <span className="flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-[#0B1120]/90 px-3 py-1.5 font-mono text-xs text-cyan-300 backdrop-blur-md">
              <MousePointerClick className="h-3.5 w-3.5" />
              Click to interact live
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

export default LiveProjectPreview;
