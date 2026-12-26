import { useRef, useState, type ChangeEvent } from 'react';
import { Image as ImageIcon, Smile, Trash2, Type, Upload } from 'lucide-react';
import type { AvatarMode, ProfileConfig } from '../../types';
import { compressImageFile } from '../../utils/image';
import { MASCOT_PRESETS, MascotSvg } from '../Artwork';

interface ProfileTabProps {
  profile: ProfileConfig;
  productsSectionTitle: string;
  linksSectionTitle: string;
  onChangeProfile: (next: ProfileConfig) => void;
  onChangeProductsTitle: (title: string) => void;
  onChangeLinksTitle: (title: string) => void;
}

const AVATAR_BG_SWATCHES = ['#ffd86b', '#f6b09a', '#c5b8f7', '#b8e2f8', '#b7e2ba', '#ffffff'];

export function ProfileTab({
  profile,
  productsSectionTitle,
  linksSectionTitle,
  onChangeProfile,
  onChangeProductsTitle,
  onChangeLinksTitle,
}: ProfileTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState('');
  const [uploading, setUploading] = useState(false);

  const modes: Array<{ id: AvatarMode; label: string; icon: typeof Smile }> = [
    { id: 'mascot', label: 'Maskot', icon: Smile },
    { id: 'image', label: 'Foto / Upload', icon: ImageIcon },
    { id: 'initials', label: 'Inisial', icon: Type },
  ];

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploading(true);
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 400,
        maxHeight: 400,
        quality: 0.86,
      });
      onChangeProfile({ ...profile, avatarMode: 'image', avatarImageUrl: dataUrl });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Gagal memproses foto.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-5">
      {/* Avatar Customization */}
      <div className="space-y-4 rounded-[20px] border border-[#e4dff2] bg-white p-4">
        <div>
          <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">Foto Profil / Avatar</h3>
          <p className="mt-0.5 text-[12.5px] text-[#625d73]">
            Gunakan maskot bawaan, unggah foto/logo, atau tampilkan inisial nama.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {modes.map((m) => {
            const Icon = m.icon;
            const active = profile.avatarMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onChangeProfile({ ...profile, avatarMode: m.id })}
                className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[14px] border-[1.5px] px-2 py-2.5 text-[12px] font-bold transition-all ${
                  active
                    ? 'border-[#1e1b3a] bg-[#ffd86b] text-[#1e1b3a] shadow-[0_2px_0_0_#1e1b3a]'
                    : 'border-[#e4dff2] bg-[#fbf7ea]/60 text-[#625d73] hover:border-[#1e1b3a]/40 hover:text-[#1e1b3a]'
                }`}
              >
                <Icon size={16} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {profile.avatarMode === 'mascot' && (
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {MASCOT_PRESETS.map((m) => {
              const selected = profile.mascot === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onChangeProfile({ ...profile, mascot: m.id })}
                  className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-[14px] border-2 p-2.5 transition-all ${
                    selected
                      ? 'border-[#1e1b3a] bg-[#fbf7ea] shadow-[0_3px_0_0_#1e1b3a]'
                      : 'border-[#e4dff2] bg-white hover:border-[#1e1b3a]/40'
                  }`}
                >
                  <div
                    className="h-12 w-12 overflow-hidden rounded-full border-[1.5px] border-[#1e1b3a] p-0.5"
                    style={{ backgroundColor: profile.avatarBgColor }}
                  >
                    <MascotSvg mascot={m.id} />
                  </div>
                  <span className="text-[11px] font-bold text-[#1e1b3a]">{m.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {profile.avatarMode === 'image' && (
          <div className="space-y-3">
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
                <span>{uploading ? 'Memproses...' : 'Unggah Foto'}</span>
              </button>
              {profile.avatarImageUrl && (
                <button
                  type="button"
                  onClick={() => onChangeProfile({ ...profile, avatarImageUrl: '' })}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border border-[#f2c6c6] bg-[#fff5f5] px-3 py-2 text-[13px] font-bold text-[#c93b3b]"
                >
                  <Trash2 size={14} />
                  <span>Hapus</span>
                </button>
              )}
            </div>
            {uploadError && (
              <p className="text-[12px] font-semibold text-[#c93b3b]">{uploadError}</p>
            )}
            <input
              type="url"
              value={profile.avatarImageUrl.startsWith('data:') ? '' : profile.avatarImageUrl}
              onChange={(e) =>
                onChangeProfile({ ...profile, avatarImageUrl: e.target.value })
              }
              placeholder={
                profile.avatarImageUrl.startsWith('data:')
                  ? 'Menggunakan foto hasil unggahan lokal'
                  : 'Atau tempel URL foto profil (https://...)'
              }
              className="w-full rounded-[12px] border border-[#d6d0e8] bg-[#fbf7ea]/40 px-3 py-2 text-[13px] text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
            />
          </div>
        )}

        {profile.avatarMode === 'initials' && (
          <div>
            <label className="mb-1 block text-[12.5px] font-bold text-[#1e1b3a]">
              Teks Inisial (maks. 3 huruf)
            </label>
            <input
              type="text"
              maxLength={3}
              value={profile.initials}
              onChange={(e) =>
                onChangeProfile({ ...profile, initials: e.target.value.toUpperCase() })
              }
              placeholder="WS"
              className="w-32 rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-center text-[16px] font-extrabold uppercase tracking-wider text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
            />
          </div>
        )}

        {/* Background & Ring */}
        <div className="grid grid-cols-1 gap-3 border-t border-[#efeaf8] pt-3 sm:grid-cols-2">
          <div>
            <span className="mb-1.5 block text-[12px] font-bold text-[#1e1b3a]">
              Warna latar lingkaran
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {AVATAR_BG_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => onChangeProfile({ ...profile, avatarBgColor: hex })}
                  aria-label={`Warna ${hex}`}
                  className={`h-7 w-7 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
                    profile.avatarBgColor.toLowerCase() === hex
                      ? 'border-[#1e1b3a] scale-110'
                      : 'border-[#d6d0e8]'
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
              <input
                type="color"
                value={profile.avatarBgColor}
                onChange={(e) =>
                  onChangeProfile({ ...profile, avatarBgColor: e.target.value })
                }
                aria-label="Pilih warna kustom"
                className="h-7 w-7 cursor-pointer rounded-full border border-[#d6d0e8] bg-transparent p-0"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-bold text-[#1e1b3a]">
              <input
                type="checkbox"
                checked={profile.showAvatarBorder}
                onChange={(e) =>
                  onChangeProfile({ ...profile, showAvatarBorder: e.target.checked })
                }
                className="h-4 w-4 accent-[#6b53d6]"
              />
              <span>Bingkai avatar</span>
            </label>
            {profile.showAvatarBorder && (
              <input
                type="color"
                value={profile.avatarBorderColor}
                onChange={(e) =>
                  onChangeProfile({ ...profile, avatarBorderColor: e.target.value })
                }
                aria-label="Warna bingkai"
                className="h-7 w-10 cursor-pointer rounded border border-[#d6d0e8]"
              />
            )}
          </div>
        </div>
      </div>

      {/* Text Info */}
      <div className="space-y-3.5 rounded-[20px] border border-[#e4dff2] bg-white p-4">
        <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">Identitas &amp; Teks</h3>

        <div>
          <label className="mb-1 block text-[12.5px] font-bold text-[#1e1b3a]">
            Nama Tampilan
          </label>
          <input
            type="text"
            value={profile.displayName}
            onChange={(e) =>
              onChangeProfile({ ...profile, displayName: e.target.value })
            }
            placeholder="Warga Sebelah"
            className="w-full rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-[14px] font-semibold text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
          />
        </div>

        <div>
          <label className="mb-1 block text-[12.5px] font-bold text-[#1e1b3a]">
            Bio Singkat
          </label>
          <textarea
            rows={2}
            value={profile.bio}
            onChange={(e) => onChangeProfile({ ...profile, bio: e.target.value })}
            placeholder="Cerita sehari-hari dalam animasi 2D."
            className="w-full resize-none rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-[13.5px] text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12.5px] font-bold text-[#1e1b3a]">
              Judul Seksi Produk
            </label>
            <input
              type="text"
              value={productsSectionTitle}
              onChange={(e) => onChangeProductsTitle(e.target.value)}
              placeholder="Guide & Skill"
              className="w-full rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-[13.5px] text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12.5px] font-bold text-[#1e1b3a]">
              Judul Seksi Tautan
            </label>
            <input
              type="text"
              value={linksSectionTitle}
              onChange={(e) => onChangeLinksTitle(e.target.value)}
              placeholder="Temukan aku di sini"
              className="w-full rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-[13.5px] text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-[12.5px] font-bold text-[#1e1b3a]">
            Teks Footer
          </label>
          <input
            type="text"
            value={profile.footerText}
            onChange={(e) =>
              onChangeProfile({ ...profile, footerText: e.target.value })
            }
            placeholder="© 2026 Warga Sebelah"
            className="w-full rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-[13px] text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
          />
        </div>
      </div>
    </div>
  );
}
