import { onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { SITE_CONFIG_DOC_REF } from '../firebase';
import type { SiteConfig } from '../types';
import { sanitizeUrl } from './image';
import { deepMergeConfig, saveSiteConfigCache } from './storage';

const MAX_FIRESTORE_BYTES = 920_000;

export function subscribeSiteConfig(
  onUpdate: (config: SiteConfig) => void,
  onError?: (err: Error) => void
): () => void {
  return onSnapshot(
    SITE_CONFIG_DOC_REF,
    (snapshot) => {
      if (!snapshot.exists()) {
        return;
      }
      const merged = deepMergeConfig(snapshot.data());
      saveSiteConfigCache(merged);
      onUpdate(merged);
    },
    (error) => {
      onError?.(error);
    }
  );
}

export async function saveCloudSiteConfig(
  config: SiteConfig,
  _updatedByEmail: string
): Promise<{ ok: boolean; error?: string }> {
  const payload = {
    banner: {
      ...config.banner,
      imageUrl: config.banner.imageUrl.trim(),
    },
    profile: {
      ...config.profile,
      avatarImageUrl: config.profile.avatarImageUrl.trim(),
    },
    featuredLink: {
      ...config.featuredLink,
      url: config.featuredLink.url.trim() ? sanitizeUrl(config.featuredLink.url) : '',
    },
    productsSectionTitle: config.productsSectionTitle,
    products: config.products.map((p) => ({
      ...p,
      url: p.url.trim() ? sanitizeUrl(p.url) : '#',
      thumbImageUrl: p.thumbImageUrl.trim(),
    })),
    linksSectionTitle: config.linksSectionTitle,
    socialLinks: config.socialLinks.map((l) => ({
      ...l,
      url: l.url.trim() ? sanitizeUrl(l.url) : '#',
    })),
    theme: config.theme,
  };

  const estimatedBytes = new Blob([JSON.stringify(payload)]).size;
  if (estimatedBytes > MAX_FIRESTORE_BYTES) {
    const kb = Math.round(estimatedBytes / 1024);
    return {
      ok: false,
      error: `Total data (${kb} KB) melebihi batas gratis Firestore (~900 KB). Gunakan URL gambar atau perkecil jumlah gambar unggahan.`,
    };
  }

  try {
    await setDoc(SITE_CONFIG_DOC_REF, {
      ...payload,
      updatedAt: serverTimestamp(),
    });
    saveSiteConfigCache(payload);
    return { ok: true };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Gagal menyimpan perubahan ke Firebase.';
    if (message.includes('permission-denied') || message.includes('Missing or insufficient')) {
      return {
        ok: false,
        error: 'Akses ditolak oleh Firestore Rules. Pastikan kamu login dengan akun admin terverifikasi.',
      };
    }
    return { ok: false, error: message };
  }
}
