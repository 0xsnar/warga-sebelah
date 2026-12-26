import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, Copy, Download, Lock, RotateCcw, Upload } from 'lucide-react';
import { THEME_PRESETS } from '../../data/defaultConfig';
import type { SiteConfig, ThemeConfig } from '../../types';
import {
  getAdminPassword,
  parseImportedConfig,
  setAdminPassword,
} from '../../utils/storage';

interface ThemeSettingsTabProps {
  config: SiteConfig;
  onChangeTheme: (next: ThemeConfig) => void;
  onImportConfig: (next: SiteConfig) => void;
  onResetDefault: () => void;
}

export function ThemeSettingsTab({
  config,
  onChangeTheme,
  onImportConfig,
  onResetDefault,
}: ThemeSettingsTabProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [copiedJson, setCopiedJson] = useState(false);

  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'warga-sebelah-config.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ type: 'ok', text: 'File JSON konfigurasi berhasil diunduh.' });
  }

  async function handleCopyJson() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      setStatusMsg({ type: 'err', text: 'Gagal menyalin ke clipboard.' });
    }
  }

  async function handleImportFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = parseImportedConfig(text);
      if (result.error || !result.config) {
        setStatusMsg({ type: 'err', text: result.error || 'Gagal membaca file.' });
      } else {
        onImportConfig(result.config);
        setStatusMsg({
          type: 'ok',
          text: 'Konfigurasi berhasil diimpor! Klik Simpan Perubahan.',
        });
      }
    } catch {
      setStatusMsg({ type: 'err', text: 'Gagal membaca file JSON.' });
    } finally {
      e.target.value = '';
    }
  }

  function handleChangePassword(e: FormEvent) {
    e.preventDefault();
    const expected = getAdminPassword();
    if (currentPass !== expected) {
      setPassMsg({ type: 'err', text: 'Kata sandi saat ini tidak cocok.' });
      return;
    }
    if (newPass.trim().length < 4) {
      setPassMsg({ type: 'err', text: 'Kata sandi baru minimal 4 karakter.' });
      return;
    }
    setAdminPassword(newPass.trim());
    setCurrentPass('');
    setNewPass('');
    setPassMsg({ type: 'ok', text: 'Kata sandi admin berhasil diperbarui.' });
  }

  return (
    <div className="space-y-5">
      {/* Theme Presets */}
      <div className="space-y-3 rounded-[20px] border border-[#e4dff2] bg-white p-4">
        <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">Tema Warna</h3>
        <p className="text-[12px] text-[#625d73]">
          Pilih palet siap pakai atau sesuaikan warnanya secara manual di bawah.
        </p>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {THEME_PRESETS.map((preset) => {
            const active =
              config.theme.pageBg.toLowerCase() === preset.theme.pageBg.toLowerCase() &&
              config.theme.accentColor.toLowerCase() ===
                preset.theme.accentColor.toLowerCase();
            return (
              <button
                key={preset.name}
                type="button"
                onClick={() => onChangeTheme(preset.theme)}
                className={`flex cursor-pointer items-center justify-between rounded-[14px] border-2 px-3 py-2.5 text-left transition-all ${
                  active
                    ? 'border-[#1e1b3a] bg-[#fbf7ea] shadow-[0_3px_0_0_#1e1b3a]'
                    : 'border-[#e4dff2] bg-white hover:border-[#1e1b3a]/40'
                }`}
              >
                <span className="text-[13px] font-bold text-[#1e1b3a]">
                  {preset.name}
                </span>
                <span className="flex items-center -space-x-1.5">
                  {preset.preview.map((hex) => (
                    <span
                      key={hex}
                      className="h-5 w-5 rounded-full border border-[#1e1b3a]/25"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[#efeaf8] pt-3 sm:grid-cols-3">
          {(
            [
              { key: 'pageBg', label: 'Latar halaman' },
              { key: 'outerBg', label: 'Latar luar' },
              { key: 'textColor', label: 'Teks utama' },
              { key: 'accentColor', label: 'Warna harga' },
              { key: 'cardBg', label: 'Kartu produk' },
              { key: 'linkBorderColor', label: 'Garis tombol' },
            ] as Array<{ key: keyof ThemeConfig; label: string }>
          ).map((field) => (
            <label key={field.key} className="block">
              <span className="mb-1 block text-[11.5px] font-bold text-[#625d73]">
                {field.label}
              </span>
              <div className="flex items-center gap-1.5 rounded-[10px] border border-[#d6d0e8] p-1">
                <input
                  type="color"
                  value={config.theme[field.key]}
                  onChange={(e) =>
                    onChangeTheme({ ...config.theme, [field.key]: e.target.value })
                  }
                  className="h-7 w-8 cursor-pointer rounded border-0 bg-transparent"
                />
                <span className="font-mono text-[11px] font-semibold text-[#1e1b3a]">
                  {config.theme[field.key].toUpperCase()}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Backup / Restore */}
      <div className="space-y-3 rounded-[20px] border border-[#e4dff2] bg-white p-4">
        <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">
          Backup &amp; Restore Konfigurasi
        </h3>
        <p className="text-[12px] text-[#625d73]">
          Perubahan tersimpan di browser ini. Unduh JSON untuk cadangan atau memindahkannya ke perangkat lain / kode produksi.
        </p>

        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          onChange={handleImportFile}
          className="hidden"
        />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border-[1.5px] border-[#1e1b3a] bg-[#ffd86b] px-3.5 py-2 text-[12.5px] font-bold text-[#1e1b3a] hover:-translate-y-0.5"
          >
            <Download size={14} />
            <span>Ekspor JSON</span>
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border border-[#1e1b3a] bg-white px-3.5 py-2 text-[12.5px] font-bold text-[#1e1b3a] hover:bg-[#fbf7ea]"
          >
            <Upload size={14} />
            <span>Impor JSON</span>
          </button>

          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border border-[#d6d0e8] bg-white px-3.5 py-2 text-[12.5px] font-bold text-[#625d73] hover:text-[#1e1b3a]"
          >
            {copiedJson ? <Check size={14} /> : <Copy size={14} />}
            <span>{copiedJson ? 'Tersalin!' : 'Salin JSON'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  'Kembalikan seluruh banner, profil, produk, dan tautan ke desain awal Figma?'
                )
              ) {
                onResetDefault();
                setStatusMsg({
                  type: 'ok',
                  text: 'Semua pengaturan telah dikembalikan ke desain awal.',
                });
              }
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border border-[#f2c6c6] bg-[#fff5f5] px-3.5 py-2 text-[12.5px] font-bold text-[#c93b3b] hover:bg-[#ffe8e8]"
          >
            <RotateCcw size={14} />
            <span>Reset Awal</span>
          </button>
        </div>

        {statusMsg && (
          <p
            className={`text-[12px] font-semibold ${
              statusMsg.type === 'ok' ? 'text-[#287d4c]' : 'text-[#c93b3b]'
            }`}
          >
            {statusMsg.text}
          </p>
        )}
      </div>

      {/* Admin Password */}
      <form
        onSubmit={handleChangePassword}
        className="space-y-3 rounded-[20px] border border-[#e4dff2] bg-white p-4"
      >
        <div className="flex items-center gap-2">
          <Lock size={15} className="text-[#1e1b3a]" />
          <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">
            Kata Sandi Admin
          </h3>
        </div>
        <p className="text-[12px] text-[#625d73]">
          Berlaku untuk demo di browser ini. Untuk proteksi produksi multi-pengguna, hubungkan ke backend/auth (mis. Supabase).
        </p>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <input
            type="password"
            value={currentPass}
            onChange={(e) => setCurrentPass(e.target.value)}
            placeholder="Kata sandi saat ini"
            className="w-full rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-[13px] outline-none focus:border-[#1e1b3a]"
          />
          <input
            type="password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
            placeholder="Kata sandi baru (min. 4)"
            className="w-full rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-[13px] outline-none focus:border-[#1e1b3a]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="submit"
            className="cursor-pointer rounded-[12px] border-[1.5px] border-[#1e1b3a] bg-[#1e1b3a] px-4 py-2 text-[12.5px] font-bold text-white hover:opacity-90"
          >
            Perbarui Kata Sandi
          </button>
          {passMsg && (
            <span
              className={`text-[12px] font-semibold ${
                passMsg.type === 'ok' ? 'text-[#287d4c]' : 'text-[#c93b3b]'
              }`}
            >
              {passMsg.text}
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
