import { ExternalLink, Play, PlayCircle, X } from 'lucide-react';

export type InternalVideoItem = {
  id: string;
  label: string;
  moduleName: string;
  url: string;
};

export type ParsedVideoSource =
  | {
      kind: 'youtube';
      videoId: string;
      embedUrl: string;
      thumbnailUrl: string;
      externalUrl: string;
    }
  | {
      kind: 'native';
      src: string;
      externalUrl: string;
    }
  | {
      kind: 'external';
      externalUrl: string;
    };

function parseYouTubeStartSeconds(raw: string | null): number {
  if (!raw) return 0;
  if (/^\d+$/.test(raw)) return Number.parseInt(raw, 10);
  const match = raw.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i);
  if (!match) return 0;
  const hours = Number.parseInt(match[1] ?? '0', 10);
  const minutes = Number.parseInt(match[2] ?? '0', 10);
  const seconds = Number.parseInt(match[3] ?? '0', 10);
  return hours * 3600 + minutes * 60 + seconds;
}

export function resolvePlayableVideo(rawUrl: string): ParsedVideoSource {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { kind: 'external', externalUrl: '#' };
  }

  if (/\.(mp4|webm|ogg|m4v)(\?.*)?$/i.test(trimmed)) {
    return {
      kind: 'native',
      src: trimmed,
      externalUrl: trimmed,
    };
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = parsed.pathname.split('/').filter(Boolean)[0] ?? '';
    } else if (
      host === 'youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v') ?? '';
      } else {
        const segments = parsed.pathname.split('/').filter(Boolean);
        if (
          segments[0] === 'embed' ||
          segments[0] === 'shorts' ||
          segments[0] === 'live'
        ) {
          videoId = segments[1] ?? '';
        }
      }
    }

    if (videoId) {
      const startSeconds = parseYouTubeStartSeconds(
        parsed.searchParams.get('t') ?? parsed.searchParams.get('start'),
      );
      const embedParams = new URLSearchParams({
        autoplay: '1',
        rel: '0',
        modestbranding: '1',
        playsinline: '1',
      });
      if (startSeconds > 0) {
        embedParams.set('start', String(startSeconds));
      }

      return {
        kind: 'youtube',
        videoId,
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${embedParams.toString()}`,
        thumbnailUrl: `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`,
        externalUrl: trimmed,
      };
    }
  } catch {
    // Fall back to external URL when URL constructor fails
  }

  return { kind: 'external', externalUrl: trimmed };
}

type InternalVideoPlayerProps = {
  video: InternalVideoItem;
  playlist?: InternalVideoItem[];
  levelBadge?: string;
  nowPlayingLabel: string;
  closeLabel: string;
  externalLabel: string;
  onSelectVideo?: (video: InternalVideoItem) => void;
  onClose: () => void;
};

export function InternalVideoPlayer({
  video,
  playlist = [],
  levelBadge,
  nowPlayingLabel,
  closeLabel,
  externalLabel,
  onSelectVideo,
  onClose,
}: InternalVideoPlayerProps) {
  const source = resolvePlayableVideo(video.url);

  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-[#0b2d5b]/15 bg-[#071f3f] text-white shadow-xl shadow-[#0b2d5b]/15">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0b2d5b] px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#14b8a6] text-white shadow-sm">
            <Play size={16} fill="currentColor" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {levelBadge && (
                <span className="rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-extrabold tracking-wider text-[#8ff4e8]">
                  {levelBadge}
                </span>
              )}
              <span className="text-[11px] font-bold text-blue-200">{video.moduleName}</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="text-[11px] font-semibold text-[#8ff4e8]">{nowPlayingLabel}</span>
            </div>
            <p className="truncate text-sm font-extrabold text-white sm:text-base">{video.label}</p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={source.externalUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-blue-100 transition hover:bg-white/20 hover:text-white"
          >
            <span>{externalLabel}</span>
            <ExternalLink size={12} />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="grid h-10 w-10 cursor-pointer touch-manipulation place-items-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white hover:text-[#0b2d5b]"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="relative aspect-video w-full bg-black">
        {source.kind === 'youtube' ? (
          <iframe
            key={source.embedUrl}
            src={source.embedUrl}
            title={`${levelBadge ? `${levelBadge} · ` : ''}${video.moduleName} — ${video.label}`}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : source.kind === 'native' ? (
          <video
            key={source.src}
            src={source.src}
            controls
            autoPlay
            playsInline
            className="h-full w-full bg-black object-contain"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
            <PlayCircle size={40} className="text-[#8ff4e8]" />
            <p className="text-sm font-bold text-blue-100">{video.label}</p>
            <a
              href={source.externalUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full bg-[#14b8a6] px-5 py-2.5 text-xs font-extrabold text-white"
            >
              <span>{externalLabel}</span>
              <ExternalLink size={14} />
            </a>
          </div>
        )}
      </div>

      {playlist.length > 1 && onSelectVideo && (
        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-[#082447] px-4 py-3 sm:px-5">
          {playlist.map((item) => {
            const isActive = item.id === video.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectVideo(item)}
                className={`inline-flex min-h-[38px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11px] font-bold transition ${
                  isActive
                    ? 'border-[#14b8a6] bg-[#14b8a6] text-white shadow-sm'
                    : 'border-white/15 bg-white/5 text-blue-100 hover:border-white/30 hover:bg-white/10 hover:text-white'
                }`}
              >
                <PlayCircle size={13} className={isActive ? 'text-white' : 'text-[#f59e0b]'} />
                <span>{item.moduleName}</span>
                <span aria-hidden="true" className="opacity-50">
                  ·
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
