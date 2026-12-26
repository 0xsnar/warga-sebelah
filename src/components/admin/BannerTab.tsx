import { useRef, useState, type ChangeEvent } from 'react';
import { Image as ImageIcon, Palette, Sparkles, Trash2, Upload } from 'lucide-react';
import type { BannerConfig, BannerHeight, BannerMode, ImagePosition } from '../../types';
import { compressImageFile } from '../../utils/image';
import { BANNER_PRESETS, BannerPresetArtwork } from '../Artwork';

interface BannerTabProps {
  banner: BannerConfig;
  onChange: (next: BannerConfig) => void;
}

export function BannerTab({ banner, onChange }: BannerTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState('');
  const [uploading, setUploading] = useState(false);

  const modes: Array<{ id: BannerMode; label: string; icon: typeof Sparkles }> = [
    { id: 'preset', label: 'Ilustrasi Preset', icon: Sparkles },
    { id: 'image', label: 'Gambar / Upload', icon: ImageIcon },
    { id: 'gradient', label: 'Gradasi Warna', icon: Palette },
  ];

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 760,
        maxHeight: 360,
        quality: 0.74,
      });
      onChange({ ...banner, mode: 'image', imageUrl: dataUrl });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Gagal memproses gambar.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-5">
      {/* Mode Switcher */}
      <div className="rounded-[20px] border border-[#e4dff2] bg-white p-4">
        <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">Jenis Banner</h3>
        <p className="mt-0.5 text-[12.5px] text-[#625d73]">
          Pilih ilustrasi bawaan, unggah gambarmu sendiri, atau gunakan warna gradasi.
        </p>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {modes.map((m) => {
            const Icon = m.icon;
            const active = banner.mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onChange({ ...banner, mode: m.id })}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] px-2 py-2.5 text-[12px] font-bold transition-all ${
                  active
                    ? 'border-[#1e1b3a] bg-[#ffd86b] text-[#1e1b3a] shadow-[0_2px_0_0_#1e1b3a]'
                    : 'border-[#e4dff2] bg-[#fbf7ea]/60 text-[#625d73] hover:border-[#1e1b3a]/40 hover:text-[#1e1b3a]'
                }`}
              >
                <Icon size={16} />
                <span className="text-center leading-tight">{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preset Selection */}
      {banner.mode === 'preset' && (
        <div className="rounded-[20px] border border-[#e4dff2] bg-white p-4">
          <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">Pilih Ilustrasi</h3>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {BANNER_PRESETS.map((preset) => {
              const selected = banner.preset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChange({ ...banner, preset: preset.id })}
                  className={`group cursor-pointer overflow-hidden rounded-[16px] border-2 text-left transition-all ${
                    selected
                      ? 'border-[#1e1b3a] shadow-[0_4px_0_0_#1e1b3a]'
                      : 'border-[#e4dff2] hover:border-[#1e1b3a]/40'
                  }`}
                >
                  <div className="aspect-[420/156] w-full overflow-hidden">
                    <BannerPresetArtwork
                      preset={preset.id}
                      showBunting={banner.showBunting}
                    />
                  </div>
                  <div className="flex items-center justify-between bg-white px-3 py-2">
                    <div>
                      <div className="text-[13px] font-extrabold text-[#1e1b3a]">
                        {preset.label}
                      </div>
                      <div className="text-[11px] text-[#625d73]">{preset.desc}</div>
                    </div>
                    {selected && (
                      <span className="rounded-full bg-[#ffd86b] px-2 py-0.5 text-[10px] font-extrabold text-[#1e1b3a]">
                        Aktif
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Image Upload / URL */}
      {banner.mode === 'image' && (
        <div className="space-y-4 rounded-[20px] border border-[#e4dff2] bg-white p-4">
          <div>
            <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">Gambar Banner</h3>
            <p className="mt-0.5 text-[12px] text-[#625d73]">
              Rekomendasi ukuran lebar 860×320 px (JPG, PNG, WebP).
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[12px] border-[1.5px] border-[#1e1b3a] bg-[#ffd86b] px-4 py-2 text-[13px] font-bold text-[#1e1b3a] transition-all hover:-translate-y-0.5 disabled:opacity-60"
            >
              <Upload size={15} />
              <span>{uploading ? 'Memproses...' : 'Unggah Gambar'}</span>
            </button>

            {banner.imageUrl && (
              <button
                type="button"
                onClick={() => onChange({ ...banner, imageUrl: '' })}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border border-[#f2c6c6] bg-[#fff5f5] px-3 py-2 text-[13px] font-bold text-[#c93b3b] hover:bg-[#ffe8e8]"
              >
                <Trash2 size={14} />
                <span>Hapus</span>
              </button>
            )}
          </div>

          {uploadError && (
            <p className="text-[12px] font-semibold text-[#c93b3b]">{uploadError}</p>
          )}

          <div>
            <label className="mb-1 block text-[12.5px] font-bold text-[#1e1b3a]">
              Atau tempel URL gambar
            </label>
            <input
              type="url"
              value={banner.imageUrl.startsWith('data:') ? '' : banner.imageUrl}
              onChange={(e) => onChange({ ...banner, imageUrl: e.target.value })}
              placeholder={
                banner.imageUrl.startsWith('data:')
                  ? 'Menggunakan gambar hasil unggahan lokal'
                  : 'https://contoh.com/banner.jpg'
              }
              className="w-full rounded-[12px] border border-[#d6d0e8] bg-[#fbf7ea]/40 px-3 py-2 text-[13px] text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
            />
          </div>

          <div>
            <span className="mb-1.5 block text-[12.5px] font-bold text-[#1e1b3a]">
              Posisi fokus gambar
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'top', label: 'Atas' },
                  { id: 'center', label: 'Tengah' },
                  { id: 'bottom', label: 'Bawah' },
                ] as Array<{ id: ImagePosition; label: string }>
              ).map((pos) => (
                <button
                  key={pos.id}
                  type="button"
                  onClick={() => onChange({ ...banner, imagePosition: pos.id })}
                  className={`cursor-pointer rounded-[10px] border py-1.5 text-[12.5px] font-bold ${
                    banner.imagePosition === pos.id
                      ? 'border-[#1e1b3a] bg-[#1e1b3a] text-white'
                      : 'border-[#d6d0e8] bg-white text-[#625d73]'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between text-[12.5px] font-bold text-[#1e1b3a]">
              <span>Gelapkan latar (overlay)</span>
              <span>{Math.round(banner.imageOverlayOpacity * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={0.6}
              step={0.05}
              value={banner.imageOverlayOpacity}
              onChange={(e) =>
                onChange({ ...banner, imageOverlayOpacity: Number(e.target.value) })
              }
              className="w-full accent-[#6b53d6]"
            />
          </div>
        </div>
      )}

      {/* Gradient Settings */}
      {banner.mode === 'gradient' && (
        <div className="rounded-[20px] border border-[#e4dff2] bg-white p-4">
          <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">Warna Gradasi</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1 block text-[12px] font-bold text-[#625d73]">
                Warna Awal
              </span>
              <div className="flex items-center gap-2 rounded-[12px] border border-[#d6d0e8] p-1.5">
                <input
                  type="color"
                  value={banner.gradientFrom}
                  onChange={(e) =>
                    onChange({ ...banner, gradientFrom: e.target.value })
                  }
                  className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent"
                />
                <span className="font-mono text-[12px] font-semibold text-[#1e1b3a]">
                  {banner.gradientFrom.toUpperCase()}
                </span>
              </div>
            </label>
            <label className="block">
              <span className="mb-1 block text-[12px] font-bold text-[#625d73]">
                Warna Akhir
              </span>
              <div className="flex items-center gap-2 rounded-[12px] border border-[#d6d0e8] p-1.5">
                <input
                  type="color"
                  value={banner.gradientTo}
                  onChange={(e) =>
                    onChange({ ...banner, gradientTo: e.target.value })
                  }
                  className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent"
                />
                <span className="font-mono text-[12px] font-semibold text-[#1e1b3a]">
                  {banner.gradientTo.toUpperCase()}
                </span>
              </div>
            </label>
          </div>
        </div>
      )}

      {/* Banner Options (Height + Bunting) */}
      <div className="space-y-4 rounded-[20px] border border-[#e4dff2] bg-white p-4">
        <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">Pengaturan Tampilan</h3>

        <div>
          <span className="mb-1.5 block text-[12.5px] font-bold text-[#1e1b3a]">
            Tinggi banner
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'compact', label: 'Ringkas' },
                { id: 'normal', label: 'Normal' },
                { id: 'tall', label: 'Tinggi' },
              ] as Array<{ id: BannerHeight; label: string }>
            ).map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => onChange({ ...banner, height: h.id })}
                className={`cursor-pointer rounded-[10px] border py-1.5 text-[12.5px] font-bold ${
                  banner.height === h.id
                    ? 'border-[#1e1b3a] bg-[#1e1b3a] text-white'
                    : 'border-[#d6d0e8] bg-white text-[#625d73]'
                }`}
              >
                {h.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between rounded-[14px] border border-[#e4dff2] bg-[#fbf7ea]/60 px-3.5 py-2.5">
          <div>
            <div className="text-[13px] font-bold text-[#1e1b3a]">
              Tampilkan bendera hiasan
            </div>
            <div className="text-[11.5px] text-[#625d73]">
              Tali bendera segitiga khas Warga Sebelah di bagian atas.
            </div>
          </div>
          <input
            type="checkbox"
            checked={banner.showBunting}
            onChange={(e) => onChange({ ...banner, showBunting: e.target.checked })}
            className="h-4.5 w-4.5 cursor-pointer accent-[#6b53d6]"
          />
        </label>
      </div>
    </div>
  );
}
