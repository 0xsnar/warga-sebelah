export type BannerMode = 'preset' | 'image' | 'gradient';
export type BannerPresetId =
  | 'kampung-pagi'
  | 'kampung-senja'
  | 'kampung-malam'
  | 'bukit-pastel'
  | 'awan-ceria';

export type BannerHeight = 'compact' | 'normal' | 'tall';
export type ImagePosition = 'top' | 'center' | 'bottom';

export interface BannerConfig {
  mode: BannerMode;
  preset: BannerPresetId;
  imageUrl: string;
  imagePosition: ImagePosition;
  imageOverlayOpacity: number; // 0 to 0.6
  gradientFrom: string;
  gradientTo: string;
  showBunting: boolean;
  height: BannerHeight;
}

export type AvatarMode = 'mascot' | 'image' | 'initials';
export type MascotPresetId =
  | 'kucing-putih'
  | 'kucing-kuning'
  | 'beruang-krem'
  | 'burung-biru';

export interface ProfileConfig {
  displayName: string;
  bio: string;
  footerText: string;
  avatarMode: AvatarMode;
  mascot: MascotPresetId;
  avatarImageUrl: string;
  initials: string;
  avatarBgColor: string;
  showAvatarBorder: boolean;
  avatarBorderColor: string;
}

export type FeaturedIconId =
  | 'heart'
  | 'coffee'
  | 'sparkles'
  | 'star'
  | 'gift'
  | 'zap'
  | 'bag';

export interface FeaturedLinkConfig {
  enabled: boolean;
  label: string;
  url: string;
  icon: FeaturedIconId;
  bgColor: string;
  textColor: string;
  iconBgColor: string;
  iconColor: string;
  openInNewTab: boolean;
}

export type ProductThumbMode = 'preset' | 'image';
export type ProductThumbPresetId =
  | 'karakter-kucing'
  | 'latar-kampung'
  | 'latar-senja'
  | 'latar-malam'
  | 'paket-stiker'
  | 'kuas-ilustrasi';

export interface ProductItem {
  id: string;
  enabled: boolean;
  title: string;
  subtitle: string;
  price: string;
  description: string;
  url: string;
  directLink: boolean;
  ctaLabel: string;
  thumbMode: ProductThumbMode;
  thumbPreset: ProductThumbPresetId;
  thumbImageUrl: string;
}

export type SocialIconId =
  | 'youtube'
  | 'instagram'
  | 'tiktok'
  | 'twitter'
  | 'whatsapp'
  | 'threads'
  | 'facebook'
  | 'discord'
  | 'globe'
  | 'mail'
  | 'bag'
  | 'music'
  | 'heart';

export interface SocialLinkItem {
  id: string;
  enabled: boolean;
  label: string;
  url: string;
  icon: SocialIconId;
  iconBgColor: string;
  iconColor: string;
  openInNewTab: boolean;
}

export interface ThemeConfig {
  pageBg: string;
  outerBg: string;
  textColor: string;
  mutedTextColor: string;
  accentColor: string;
  cardBg: string;
  cardBorderColor: string;
  linkBg: string;
  linkBorderColor: string;
}

export interface SiteConfig {
  banner: BannerConfig;
  profile: ProfileConfig;
  featuredLink: FeaturedLinkConfig;
  productsSectionTitle: string;
  products: ProductItem[];
  linksSectionTitle: string;
  socialLinks: SocialLinkItem[];
  theme: ThemeConfig;
}
