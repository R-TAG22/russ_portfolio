import React, { useRef, useState } from 'react';
import {
  Upload,
  Plus,
  Trash2,
  FolderOpen,
  Link2,
  ChevronUp,
  ChevronDown,
  Images,
  RefreshCw,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { ProfileCarouselPhoto } from '../types/schema';
import { MediaGalleryModal } from './MediaGalleryModal';
import defaultAboutPhoto from '../../assets/images/regenerated_image_1788105382320.jpg';
import secondaryAboutPhoto from '../../assets/images/regenerated_image_1788104909192.png';

export const DEFAULT_PROFILE_CAROUSEL_PHOTOS: ProfileCarouselPhoto[] = [
  {
    id: 'about-slide-1',
    url: defaultAboutPhoto,
    alt: 'Russell Taga-an - Studio Portrait',
  },
  {
    id: 'about-slide-2',
    url: secondaryAboutPhoto,
    alt: 'Russell Taga-an - Editorial Portrait',
  },
];

export const normalizeCarouselImageUrl = (rawUrl: string): string => {
  const trimmed = rawUrl.trim();
  const githubBlobMatch = trimmed.match(
    /^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/blob\/(.+)$/i
  );
  if (githubBlobMatch) {
    const [, owner, repo, path] = githubBlobMatch;
    return `https://raw.githubusercontent.com/${owner}/${repo}/${path}`;
  }
  return trimmed;
};

/**
 * Downscales large user-uploaded photos to max 1080px so multiple portraits
 * remain crisp while staying comfortably within browser localStorage limits.
 */
const compressImageFileToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Empty image data'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 1080;
        let { width, height } = img;
        if (width <= MAX_DIM && height <= MAX_DIM && file.size < 350 * 1024) {
          resolve(result);
          return;
        }
        if (width > height && width > MAX_DIM) {
          height = Math.round((height * MAX_DIM) / width);
          width = MAX_DIM;
        } else if (height >= width && height > MAX_DIM) {
          width = Math.round((width * MAX_DIM) / height);
          height = MAX_DIM;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        } catch {
          resolve(result);
        }
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  });

export const resolveProfileCarouselPhotos = (
  carouselImages?: ProfileCarouselPhoto[],
  fallbackImageUrl?: string
): ProfileCarouselPhoto[] => {
  if (Array.isArray(carouselImages) && carouselImages.length > 0) {
    return carouselImages.filter((item) => item && item.url && item.url.trim().length > 0);
  }
  if (
    fallbackImageUrl &&
    fallbackImageUrl.trim().length > 0 &&
    fallbackImageUrl !== 'https://avatars.githubusercontent.com/u/121448425?v=4'
  ) {
    return [
      {
        id: 'about-slide-primary',
        url: fallbackImageUrl,
        alt: 'Russell Taga-an Portrait',
      },
    ];
  }
  return DEFAULT_PROFILE_CAROUSEL_PHOTOS;
};

interface AboutCarouselPhotosManagerProps {
  photos: ProfileCarouselPhoto[];
  slideIntervalMs?: number;
  onChangePhotos: (updatedPhotos: ProfileCarouselPhoto[]) => void;
  onChangeInterval?: (intervalMs: number) => void;
  compact?: boolean;
}

const INTERVAL_OPTIONS = [
  { label: '2.5s (Fast)', value: 2500 },
  { label: '3.6s (Smooth)', value: 3600 },
  { label: '5.0s (Relaxed)', value: 5000 },
  { label: '7.0s (Slow)', value: 7000 },
];

export const AboutCarouselPhotosManager: React.FC<AboutCarouselPhotosManagerProps> = ({
  photos,
  slideIntervalMs = 3600,
  onChangePhotos,
  onChangeInterval,
  compact = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [urlInput, setUrlInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [galleryTargetId, setGalleryTargetId] = useState<'new' | string | null>(null);

  const flashNotice = (msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => {
      setStatusNotice((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleFilesSelected = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) return;

    setIsProcessing(true);
    try {
      const added: ProfileCarouselPhoto[] = [];
      for (const file of files) {
        const dataUrl = await compressImageFileToDataUrl(file);
        added.push({
          id: `about_photo_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          url: dataUrl,
          alt: file.name.replace(/\.[^/.]+$/, '') || 'About Portrait Photo',
        });
      }
      if (added.length > 0) {
        onChangePhotos([...photos, ...added]);
        flashNotice(
          added.length === 1
            ? '1 photo added to carousel'
            : `${added.length} photos added to carousel`
        );
      }
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleAddUrl = () => {
    const normalized = normalizeCarouselImageUrl(urlInput);
    if (!normalized) return;
    const newPhoto: ProfileCarouselPhoto = {
      id: `about_url_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      url: normalized,
      alt: `About Portrait #${photos.length + 1}`,
    };
    onChangePhotos([...photos, newPhoto]);
    setUrlInput('');
    flashNotice('Image URL added to carousel');
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= photos.length) return;
    const next = [...photos];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChangePhotos(next);
  };

  const handleRemove = (photoId: string) => {
    const next = photos.filter((p) => p.id !== photoId);
    onChangePhotos(next);
  };

  const handleUpdateAlt = (photoId: string, alt: string) => {
    onChangePhotos(photos.map((p) => (p.id === photoId ? { ...p, alt } : p)));
  };

  const handleGallerySelect = (selectedUrl: string, mediaItem?: { altText?: string; fileName?: string }) => {
    const normalized = normalizeCarouselImageUrl(selectedUrl);
    if (!normalized) return;
    if (galleryTargetId === 'new') {
      onChangePhotos([
        ...photos,
        {
          id: `about_media_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          url: normalized,
          alt: mediaItem?.altText || mediaItem?.fileName || `About Portrait #${photos.length + 1}`,
        },
      ]);
      flashNotice('Photo added from Media Gallery');
    } else if (galleryTargetId) {
      onChangePhotos(
        photos.map((p) => (p.id === galleryTargetId ? { ...p, url: normalized } : p))
      );
      flashNotice('Carousel photo replaced');
    }
    setGalleryTargetId(null);
  };

  return (
    <div
      className="space-y-2.5 text-xs"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Hidden Multi-File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            handleFilesSelected(e.target.files);
          }
        }}
      />

      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-bold text-[#1E3A5F]">
          <Images className="w-3.5 h-3.5 text-[#0EA5E9]" />
          <span>About Carousel Pictures ({photos.length})</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={isProcessing}
            onClick={() => fileInputRef.current?.click()}
            className="px-2.5 py-1 rounded-lg bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-[10.5px] font-extrabold flex items-center gap-1 cursor-pointer transition-colors shadow-2xs disabled:opacity-60"
            title="Select one or multiple pictures from your device"
          >
            <Upload className="w-3 h-3" />
            <span>{isProcessing ? 'Adding...' : '+ Upload Multiple'}</span>
          </button>

          <button
            type="button"
            onClick={() => setGalleryTargetId('new')}
            className="px-2 py-1 rounded-lg bg-[#1E3A5F] hover:bg-[#2D5D86] text-white text-[10.5px] font-bold flex items-center gap-1 cursor-pointer transition-colors shadow-2xs"
            title="Pick a photo from your Media Gallery"
          >
            <FolderOpen className="w-3 h-3 text-[#7DD3FC]" />
            <span>Gallery</span>
          </button>
        </div>
      </div>

      {/* Drag & Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFilesSelected(e.dataTransfer.files);
          }
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`rounded-xl border-2 border-dashed transition-all cursor-pointer flex items-center justify-center gap-2 text-center ${
          compact ? 'px-3 py-2' : 'px-3 py-3.5'
        } ${
          isDragging
            ? 'border-[#0EA5E9] bg-sky-50 text-[#0284C7]'
            : 'border-[#BCD5E6] bg-[#F8FBFE] hover:border-[#0EA5E9] hover:bg-sky-50/50 text-[#5A7A98]'
        }`}
      >
        <Upload className="w-4 h-4 text-[#0EA5E9] shrink-0" />
        <div className="text-[11px] font-medium leading-tight">
          <span className="font-bold text-[#1E3A5F]">Drop multiple pictures here</span> or click to browse files
        </div>
      </div>

      {/* Paste Image / GitHub URL Bar */}
      <div className="flex items-center gap-1.5">
        <div className="relative flex-1">
          <Link2 className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddUrl();
              }
            }}
            placeholder="Paste image or GitHub URL & click Add..."
            className="w-full pl-8 pr-2.5 py-1.5 rounded-lg border border-[#BCD5E6] bg-white text-[#1E3A5F] text-[11px] focus:outline-none focus:border-[#0EA5E9]"
          />
        </div>
        <button
          type="button"
          onClick={handleAddUrl}
          disabled={!urlInput.trim()}
          className="px-2.5 py-1.5 rounded-lg bg-[#EFF6FB] hover:bg-[#E0F2FE] border border-[#BCD5E6] text-[#1E3A5F] font-bold text-[11px] flex items-center gap-1 cursor-pointer disabled:opacity-45 shrink-0"
        >
          <Plus className="w-3 h-3 text-[#0EA5E9]" />
          <span>Add URL</span>
        </button>
      </div>

      {/* Transient Confirmation Toast */}
      {statusNotice && (
        <div className="px-2.5 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-bold flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>{statusNotice}</span>
        </div>
      )}

      {/* Photo Slides List */}
      {photos.length === 0 ? (
        <div className="p-3 rounded-xl border border-dashed border-slate-200 bg-white text-center text-[11px] text-slate-400">
          No custom pictures yet. Upload or add URLs above—default portraits will show until you add yours.
        </div>
      ) : (
        <div className={`space-y-1.5 ${compact ? 'max-h-52' : 'max-h-72'} overflow-y-auto pr-0.5`}>
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              className="p-1.5 rounded-xl bg-white border border-[#BCD5E6] hover:border-[#0EA5E9]/70 flex items-center gap-2 transition-colors"
            >
              {/* Thumbnail + Slide Badge */}
              <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                <img
                  src={normalizeCarouselImageUrl(photo.url)}
                  alt={photo.alt || `Slide ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute top-0.5 left-0.5 px-1 py-0.2 rounded bg-[#1E3A5F]/85 text-white text-[8.5px] font-extrabold leading-tight">
                  #{idx + 1}
                </span>
              </div>

              {/* Label / Alt input */}
              <div className="flex-1 min-w-0">
                {compact ? (
                  <div className="truncate font-bold text-[11px] text-[#1E3A5F]">
                    {photo.alt || `Slide #${idx + 1}`}
                  </div>
                ) : (
                  <input
                    type="text"
                    value={photo.alt || ''}
                    onChange={(e) => handleUpdateAlt(photo.id, e.target.value)}
                    placeholder={`Slide #${idx + 1} label / alt text`}
                    className="w-full px-2 py-1 rounded-md border border-slate-200 focus:border-[#0EA5E9] text-[11px] text-[#1E3A5F] font-medium bg-slate-50/70 focus:bg-white focus:outline-none"
                  />
                )}
                <div className="text-[9.5px] text-slate-400 truncate mt-0.5">
                  {photo.url.startsWith('data:')
                    ? 'Uploaded local photo'
                    : photo.url.replace(/^https?:\/\//, '')}
                </div>
              </div>

              {/* Reorder, Replace & Delete Controls */}
              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => handleMove(idx, 'up')}
                  className="p-1 rounded hover:bg-slate-100 text-slate-500 hover:text-[#1E3A5F] disabled:opacity-30 cursor-pointer"
                  title="Move earlier in carousel"
                >
                  <ChevronUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === photos.length - 1}
                  onClick={() => handleMove(idx, 'down')}
                  className="p-1 rounded hover:bg-slate-100 text-slate-500 hover:text-[#1E3A5F] disabled:opacity-30 cursor-pointer"
                  title="Move later in carousel"
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryTargetId(photo.id)}
                  className="p-1 rounded hover:bg-sky-50 text-slate-500 hover:text-[#0EA5E9] cursor-pointer"
                  title="Replace from Media Gallery"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(photo.id)}
                  className="p-1 rounded hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer"
                  title="Remove photo from carousel"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Auto-Slide Tempo Control (Full Inspector Mode) */}
      {!compact && onChangeInterval && (
        <div className="pt-1 border-t border-slate-100 flex items-center justify-between gap-2">
          <label className="font-bold text-[#1E3A5F] flex items-center gap-1 text-[11px]">
            <Clock className="w-3.5 h-3.5 text-[#0EA5E9]" />
            <span>Auto-Slide Speed</span>
          </label>
          <select
            value={slideIntervalMs}
            onChange={(e) => onChangeInterval(Number(e.target.value))}
            className="px-2.5 py-1 rounded-lg border border-[#BCD5E6] bg-white text-[#1E3A5F] font-semibold text-[11px] cursor-pointer"
          >
            {INTERVAL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Media Gallery Modal for Adding / Replacing */}
      <MediaGalleryModal
        isOpen={galleryTargetId !== null}
        onClose={() => setGalleryTargetId(null)}
        onSelectImage={handleGallerySelect}
        title={
          galleryTargetId === 'new'
            ? 'Add Picture to About Carousel'
            : 'Replace About Carousel Picture'
        }
      />
    </div>
  );
};
