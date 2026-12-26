import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ExternalLink,
  Image as ImageIcon,
  Link2,
  LogOut,
  Palette,
  Save,
  Smartphone,
  User,
} from 'lucide-react';
import type { SiteConfig } from '../types';
import { MascotSvg } from './Artwork';
import { PublicPage } from './PublicPage';
import { BannerTab } from './admin/BannerTab';
import { LinksTab } from './admin/LinksTab';
import { ProfileTab } from './admin/ProfileTab';
import { ThemeSettingsTab } from './admin/ThemeSettingsTab';

type AdminTabId = 'banner' | 'profile' | 'links' | 'theme';

interface AdminPanelProps {
  savedConfig: SiteConfig;
  adminEmail: string;
  onSave: (next: SiteConfig) => Promise<{ ok: boolean; error?: string }>;
  onReset: () => SiteConfig;
  onViewPublic: () => void;
  onLogout: () => void;
}

export function AdminPanel({
  savedConfig,
  adminEmail,
  onSave,
  onReset,
  onViewPublic,
  onLogout,
}: AdminPanelProps) {
  const [draft, setDraft] = useState<SiteConfig>(() => structuredClone(savedConfig));
  const [activeTab, setActiveTab] = useState<AdminTabId>('banner');
  const [showMobilePreview, setShowMobilePreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const isDirty = JSON.stringify(draft) !== JSON.stringify(savedConfig);

  const prevSavedRef = useRef<string>(JSON.stringify(savedConfig));

  // Sync draft when remote cloud config arrives if user has no unsaved local edits
  useEffect(() => {
    const nextSavedJson = JSON.stringify(savedConfig);
    setDraft((prev) => {
      if (JSON.stringify(prev) === prevSavedRef.current) {
        return structuredClone(savedConfig);
      }
      return prev;
    });
    prevSavedRef.current = nextSavedJson;
  }, [savedConfig]);

  function showToast(type: 'ok' | 'err', text: string) {
    setFeedback({ type, text });
    if (type === 'ok') {
      window.setTimeout(() => {
        setFeedback((prev) => (prev?.text === text ? null : prev));
      }, 3500);
    }
  }

  async function handleSave() {
    if (saving) return;
    setSaving(true);
    try {
      const res = await onSave(draft);
      if (res.ok) {
        showToast('ok', 'Tersimpan online & langsung tampil untuk semua pengunjung!');
      } else {
        showToast('err', res.error || 'Gagal menyimpan perubahan.');
      }
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    const fresh = onReset();
    setDraft(structuredClone(fresh));
    showToast('ok', 'Draft dikembalikan ke desain awal Figma.');
  }

  const tabs: Array<{ id: AdminTabId; label: string; icon: typeof ImageIcon }> = [
    { id: 'banner', label: 'Banner', icon: ImageIcon },
    { id: 'profile', label: 'Profil', icon: User },
    { id: 'links', label: 'Produk & Link', icon: Link2 },
    { id: 'theme', label: 'Tema & Data', icon: Palette },
  ];

  return (
    <div className="min-h-screen bg-[#f1ecda] text-[#1e1b3a]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b-[1.5px] border-[#1e1b3a]/15 bg-[#fbf7ea]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[#1e1b3a] bg-[#ffd86b] p-0.5">
              <MascotSvg mascot="kucing-putih" />
            </div>
            <div>
              <div className="text-[15px] font-extrabold leading-tight">
                Admin {draft.profile.displayName || 'Warga Sebelah'}
              </div>
              <div className="text-[11px] font-semibold text-[#625d73]">
                {isDirty ? (
                  <span className="text-[#c96e14]">• Ada perubahan belum disimpan</span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#287d4c]">
                    <Check size={11} /> Tersimpan Online
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMobilePreview((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border border-[#1e1b3a]/25 bg-white px-3 py-1.5 text-[12.5px] font-bold text-[#1e1b3a] lg:hidden"
            >
              <Smartphone size={14} />
              <span>{showMobilePreview ? 'Editor' : 'Preview'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (isDirty) {
                  const proceed = window.confirm(
                    'Masih ada perubahan yang belum disimpan. Tetap buka halaman utama?'
                  );
                  if (!proceed) return;
                }
                onViewPublic();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border border-[#1e1b3a]/25 bg-white px-3 py-1.5 text-[12.5px] font-bold text-[#1e1b3a] hover:border-[#1e1b3a]"
            >
              <ExternalLink size={14} />
              <span className="hidden sm:inline">Lihat Halaman</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border-[1.5px] border-[#1e1b3a] px-4 py-1.5 text-[12.5px] font-extrabold transition-all disabled:opacity-60 ${
                isDirty
                  ? 'bg-[#ffd86b] text-[#1e1b3a] shadow-[0_3px_0_0_#1e1b3a] hover:-translate-y-0.5'
                  : 'bg-[#e6e0f0] text-[#625d73]'
              }`}
            >
              <Save size={14} />
              <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              title="Keluar dari admin"
              className="inline-flex cursor-pointer items-center gap-1 rounded-[12px] p-2 text-[#625d73] hover:bg-white hover:text-[#1e1b3a]"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Persistent Error Banner */}
      {feedback?.type === 'err' && (
        <div className="mx-auto max-w-[1220px] px-4 pt-4">
          <div className="flex items-start justify-between gap-3 rounded-[16px] border-[1.5px] border-[#c93b3b] bg-[#fff0f0] px-4 py-3 text-[13px] font-bold text-[#9c2222]">
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="shrink-0 cursor-pointer rounded-lg px-2 py-0.5 text-[12px] hover:bg-[#ffd9d9]"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Unsaved Reminder Banner */}
      {isDirty && feedback?.type !== 'err' && (
        <div className="mx-auto max-w-[1220px] px-4 pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-[#e3b25a] bg-[#fff6dc] px-3.5 py-2 text-[12.5px] font-semibold text-[#6b4809]">
            <span>
              Perubahan belum tayang di halaman utama sampai kamu menekan{' '}
              <strong>Simpan Perubahan</strong>.
            </span>
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="cursor-pointer rounded-[10px] border border-[#1e1b3a] bg-[#ffd86b] px-3 py-1 text-[12px] font-extrabold text-[#1e1b3a]"
            >
              {saving ? 'Menyimpan...' : 'Simpan Sekarang'}
            </button>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {feedback?.type === 'ok' && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 px-4">
          <div className="rounded-full border-[1.5px] border-[#1e1b3a] bg-[#ffd86b] px-4 py-2 text-center text-[13px] font-bold text-[#1e1b3a] shadow-[0_4px_0_0_#1e1b3a]">
            {feedback.text}
          </div>
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_400px]">
        {/* Editor Column */}
        <div className={showMobilePreview ? 'hidden lg:block' : 'block'}>
          {/* Tabs */}
          <nav
            aria-label="Menu kustomisasi"
            className="mb-4 flex gap-1.5 overflow-x-auto rounded-[18px] border border-[#e4dff2] bg-white p-1.5"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[12px] px-3 py-2 text-[13px] font-bold transition-all ${
                    active
                      ? 'bg-[#1e1b3a] text-white'
                      : 'text-[#625d73] hover:bg-[#fbf7ea] hover:text-[#1e1b3a]'
                  }`}
                >
                  <Icon size={15} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Active Tab Content */}
          {activeTab === 'banner' && (
            <BannerTab
              banner={draft.banner}
              onChange={(banner) => setDraft({ ...draft, banner })}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileTab
              profile={draft.profile}
              productsSectionTitle={draft.productsSectionTitle}
              linksSectionTitle={draft.linksSectionTitle}
              onChangeProfile={(profile) => setDraft({ ...draft, profile })}
              onChangeProductsTitle={(productsSectionTitle) =>
                setDraft({ ...draft, productsSectionTitle })
              }
              onChangeLinksTitle={(linksSectionTitle) =>
                setDraft({ ...draft, linksSectionTitle })
              }
            />
          )}

          {activeTab === 'links' && (
            <LinksTab
              featuredLink={draft.featuredLink}
              products={draft.products}
              socialLinks={draft.socialLinks}
              onChangeFeatured={(featuredLink) => setDraft({ ...draft, featuredLink })}
              onChangeProducts={(products) => setDraft({ ...draft, products })}
              onChangeSocialLinks={(socialLinks) =>
                setDraft({ ...draft, socialLinks })
              }
            />
          )}

          {activeTab === 'theme' && (
            <ThemeSettingsTab
              config={draft}
              adminEmail={adminEmail}
              onChangeTheme={(theme) => setDraft({ ...draft, theme })}
              onImportConfig={(next) => setDraft(next)}
              onResetDefault={handleReset}
            />
          )}
        </div>

        {/* Live Mobile Preview Column */}
        <aside
          className={`${
            showMobilePreview ? 'flex' : 'hidden lg:flex'
          } flex-col items-center`}
        >
          <div className="sticky top-[80px] w-full max-w-[390px]">
            <div className="mb-2.5 flex items-center justify-between px-2">
              <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#625d73]">
                Pratinjau Langsung
              </span>
              <span className="rounded-full border border-[#e4dff2] bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#625d73]">
                Mobile 390px
              </span>
            </div>

            <div className="overflow-hidden rounded-[34px] border-[6px] border-[#1e1b3a] bg-[#1e1b3a] shadow-[0_24px_60px_-20px_rgba(30,27,58,0.35)]">
              <div className="max-h-[calc(100vh-140px)] overflow-y-auto rounded-[28px]">
                <PublicPage config={draft} previewMode />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
