import { DEFAULT_CONFIG } from '../data/defaultConfig';
import type { SiteConfig } from '../types';

const STORAGE_KEY = 'warga_sebelah_site_config_v1';
const ADMIN_PASS_KEY = 'warga_sebelah_admin_pass_v1';
const ADMIN_SESSION_KEY = 'warga_sebelah_admin_session_v1';

export const DEFAULT_ADMIN_PASSWORD = 'admin';

function deepMergeConfig(raw: unknown): SiteConfig {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_CONFIG);
  const src = raw as Partial<SiteConfig>;

  return {
    banner: { ...DEFAULT_CONFIG.banner, ...(src.banner ?? {}) },
    profile: { ...DEFAULT_CONFIG.profile, ...(src.profile ?? {}) },
    featuredLink: { ...DEFAULT_CONFIG.featuredLink, ...(src.featuredLink ?? {}) },
    productsSectionTitle:
      typeof src.productsSectionTitle === 'string'
        ? src.productsSectionTitle
        : DEFAULT_CONFIG.productsSectionTitle,
    products: Array.isArray(src.products)
      ? src.products.map((item, idx) => ({
          id: typeof item?.id === 'string' ? item.id : `prod-${Date.now()}-${idx}`,
          enabled: typeof item?.enabled === 'boolean' ? item.enabled : true,
          title: typeof item?.title === 'string' ? item.title : 'Produk Baru',
          subtitle: typeof item?.subtitle === 'string' ? item.subtitle : 'Format • File',
          price: typeof item?.price === 'string' ? item.price : 'Rp0',
          description: typeof item?.description === 'string' ? item.description : '',
          url: typeof item?.url === 'string' ? item.url : '#',
          directLink: typeof item?.directLink === 'boolean' ? item.directLink : false,
          ctaLabel: typeof item?.ctaLabel === 'string' ? item.ctaLabel : 'Buka Produk',
          thumbMode: item?.thumbMode === 'image' ? 'image' : 'preset',
          thumbPreset: item?.thumbPreset ?? 'karakter-kucing',
          thumbImageUrl: typeof item?.thumbImageUrl === 'string' ? item.thumbImageUrl : '',
        }))
      : structuredClone(DEFAULT_CONFIG.products),
    linksSectionTitle:
      typeof src.linksSectionTitle === 'string'
        ? src.linksSectionTitle
        : DEFAULT_CONFIG.linksSectionTitle,
    socialLinks: Array.isArray(src.socialLinks)
      ? src.socialLinks.map((item, idx) => ({
          id: typeof item?.id === 'string' ? item.id : `link-${Date.now()}-${idx}`,
          enabled: typeof item?.enabled === 'boolean' ? item.enabled : true,
          label: typeof item?.label === 'string' ? item.label : 'Tautan Baru',
          url: typeof item?.url === 'string' ? item.url : '#',
          icon: item?.icon ?? 'globe',
          iconBgColor:
            typeof item?.iconBgColor === 'string' ? item.iconBgColor : '#1e1b3a',
          iconColor: typeof item?.iconColor === 'string' ? item.iconColor : '#ffffff',
          openInNewTab:
            typeof item?.openInNewTab === 'boolean' ? item.openInNewTab : true,
        }))
      : structuredClone(DEFAULT_CONFIG.socialLinks),
    theme: { ...DEFAULT_CONFIG.theme, ...(src.theme ?? {}) },
  };
}

export function loadSiteConfig(): SiteConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_CONFIG);
    return deepMergeConfig(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_CONFIG);
  }
}

export function saveSiteConfig(config: SiteConfig): { ok: boolean; error?: string } {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : 'Gagal menyimpan konfigurasi. Kemungkinan ukuran gambar terlalu besar.';
    return { ok: false, error: message };
  }
}

export function resetSiteConfig(): SiteConfig {
  const fresh = structuredClone(DEFAULT_CONFIG);
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return fresh;
}

export function parseImportedConfig(jsonText: string): {
  config?: SiteConfig;
  error?: string;
} {
  try {
    const parsed = JSON.parse(jsonText);
    return { config: deepMergeConfig(parsed) };
  } catch {
    return { error: 'Format JSON tidak valid. Pastikan file konfigurasi benar.' };
  }
}

export function getAdminPassword(): string {
  try {
    return window.localStorage.getItem(ADMIN_PASS_KEY) || DEFAULT_ADMIN_PASSWORD;
  } catch {
    return DEFAULT_ADMIN_PASSWORD;
  }
}

export function setAdminPassword(newPassword: string): void {
  try {
    window.localStorage.setItem(ADMIN_PASS_KEY, newPassword);
  } catch {
    // ignore
  }
}

export function isAdminAuthenticated(): boolean {
  try {
    return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(value: boolean): void {
  try {
    if (value) {
      window.sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    } else {
      window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    }
  } catch {
    // ignore
  }
}

export function getStorageKey(): string {
  return STORAGE_KEY;
}
