import { onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore';
import { auth, SITE_CONFIG_DOC_REF } from '../firebase';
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
  // Explicitly pick known fields so stale keys from local cache can never leak in
  const payload: SiteConfig = {
    banner: {
      mode: config.banner.mode,
      preset: config.banner.preset,
      imageUrl: (config.banner.imageUrl || '').trim(),
      imagePosition: config.banner.imagePosition,
      imageOverlayOpacity: Number(config.banner.imageOverlayOpacity) || 0,
      gradientFrom: config.banner.gradientFrom,
      gradientTo: config.banner.gradientTo,
      showBunting: Boolean(config.banner.showBunting),
      height: config.banner.height,
    },
    profile: {
      displayName: config.profile.displayName || '',
      bio: config.profile.bio || '',
      footerText: config.profile.footerText || '',
      avatarMode: config.profile.avatarMode,
      mascot: config.profile.mascot,
      avatarImageUrl: (config.profile.avatarImageUrl || '').trim(),
      initials: config.profile.initials || '',
      avatarBgColor: config.profile.avatarBgColor,
      showAvatarBorder: Boolean(config.profile.showAvatarBorder),
      avatarBorderColor: config.profile.avatarBorderColor,
    },
    featuredLink: {
      enabled: Boolean(config.featuredLink.enabled),
      label: config.featuredLink.label || '',
      url: config.featuredLink.url?.trim() ? sanitizeUrl(config.featuredLink.url) : '',
      icon: config.featuredLink.icon,
      bgColor: config.featuredLink.bgColor,
      textColor: config.featuredLink.textColor,
      iconBgColor: config.featuredLink.iconBgColor,
      iconColor: config.featuredLink.iconColor,
      openInNewTab: Boolean(config.featuredLink.openInNewTab),
    },
    productsSectionTitle: config.productsSectionTitle || '',
    products: config.products.map((p) => ({
      id: p.id,
      enabled: Boolean(p.enabled),
      title: p.title || '',
      subtitle: p.subtitle || '',
      price: p.price || '',
      description: p.description || '',
      url: p.url?.trim() ? sanitizeUrl(p.url) : '#',
      directLink: Boolean(p.directLink),
      ctaLabel: p.ctaLabel || '',
      thumbMode: p.thumbMode === 'image' ? 'image' : 'preset',
      thumbPreset: p.thumbPreset,
      thumbImageUrl: (p.thumbImageUrl || '').trim(),
    })),
    linksSectionTitle: config.linksSectionTitle || '',
    socialLinks: config.socialLinks.map((l) => ({
      id: l.id,
      enabled: Boolean(l.enabled),
      label: l.label || '',
      url: l.url?.trim() ? sanitizeUrl(l.url) : '#',
      icon: l.icon,
      iconBgColor: l.iconBgColor,
      iconColor: l.iconColor,
      openInNewTab: Boolean(l.openInNewTab),
    })),
    theme: {
      pageBg: config.theme.pageBg,
      outerBg: config.theme.outerBg,
      textColor: config.theme.textColor,
      mutedTextColor: config.theme.mutedTextColor,
      accentColor: config.theme.accentColor,
      cardBg: config.theme.cardBg,
      cardBorderColor: config.theme.cardBorderColor,
      linkBg: config.theme.linkBg,
      linkBorderColor: config.theme.linkBorderColor,
    },
  };

  const estimatedBytes = new Blob([JSON.stringify(payload)]).size;
  const kb = Math.round(estimatedBytes / 1024);
  if (estimatedBytes > MAX_FIRESTORE_BYTES) {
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
    console.error('[WargaSebelah] Gagal menyimpan ke Firestore:', err);
    const code =
      typeof err === 'object' && err && 'code' in err
        ? String((err as { code: unknown }).code)
        : '';
    const message =
      err instanceof Error ? err.message : 'Gagal menyimpan perubahan ke Firebase.';
    const currentEmail = auth.currentUser?.email || 'tidak ada';
    const verified = auth.currentUser?.emailVerified ? 'ya' : 'tidak';
    return {
      ok: false,
      error: `Gagal simpan (${code || 'error'}, akun: ${currentEmail}, verified: ${verified}, ukuran: ${kb} KB): ${message}`,
    };
  }
}
