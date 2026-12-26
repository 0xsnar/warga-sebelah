import {
  Coffee,
  Gift,
  Globe,
  Heart,
  Mail,
  MessageCircle,
  Music,
  ShoppingBag,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import type {
  BannerConfig,
  BannerPresetId,
  FeaturedIconId,
  MascotPresetId,
  ProductItem,
  ProductThumbPresetId,
  ProfileConfig,
  SocialIconId,
} from '../types';

export const BANNER_PRESETS: Array<{ id: BannerPresetId; label: string; desc: string }> = [
  { id: 'kampung-pagi', label: 'Kampung Pagi', desc: 'Sesuai desain Figma asli' },
  { id: 'kampung-senja', label: 'Kampung Senja', desc: 'Langit persik & matahari hangat' },
  { id: 'kampung-malam', label: 'Kampung Malam', desc: 'Bulan sabit & bintang cozy' },
  { id: 'bukit-pastel', label: 'Bukit Pastel', desc: 'Bukit hijau lembut & awan' },
  { id: 'awan-ceria', label: 'Awan Ceria', desc: 'Langit biru muda & mentari' },
];

export const MASCOT_PRESETS: Array<{ id: MascotPresetId; label: string }> = [
  { id: 'kucing-putih', label: 'Kucing Putih' },
  { id: 'kucing-kuning', label: 'Kucing Kuning' },
  { id: 'beruang-krem', label: 'Beruang Krem' },
  { id: 'burung-biru', label: 'Burung Biru' },
];

export const PRODUCT_THUMB_PRESETS: Array<{ id: ProductThumbPresetId; label: string }> = [
  { id: 'karakter-kucing', label: 'Karakter Kucing' },
  { id: 'latar-kampung', label: 'Latar Kampung' },
  { id: 'latar-senja', label: 'Latar Senja' },
  { id: 'latar-malam', label: 'Latar Malam' },
  { id: 'paket-stiker', label: 'Paket Stiker' },
  { id: 'kuas-ilustrasi', label: 'Kuas Ilustrasi' },
];

function BuntingOverlay() {
  return (
    <svg
      viewBox="0 0 420 90"
      className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
    >
      <path
        d="M -6 14 Q 112 72 268 -4"
        fill="none"
        stroke="#272147"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <polygon points="48,37 64,41 53,56" fill="#fbf7ea" />
      <polygon points="94,45 111,45 103,61" fill="#fbf7ea" />
      <polygon points="146,39 162,34 157,51" fill="#fbf7ea" />
    </svg>
  );
}

export function BannerPresetArtwork({
  preset,
  showBunting = true,
  className = '',
}: {
  preset: BannerPresetId;
  showBunting?: boolean;
  className?: string;
}) {
  if (preset === 'kampung-senja') {
    return (
      <svg
        viewBox="0 0 420 156"
        className={`h-full w-full object-cover ${className}`}
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="senjaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8a488" />
            <stop offset="100%" stopColor="#ffd7a1" />
          </linearGradient>
        </defs>
        <rect width="420" height="156" fill="url(#senjaSky)" />
        <circle cx="298" cy="70" r="46" fill="#fff09d" opacity="0.95" />
        {/* Clouds */}
        <path d="M 18 46 Q 32 34 48 42 Q 62 32 76 46 Z" fill="#ffe8d4" opacity="0.7" />
        <path d="M 332 34 Q 348 22 366 32 Q 382 24 396 36 Z" fill="#ffe8d4" opacity="0.65" />
        {/* Houses */}
        <g>
          <rect x="-8" y="96" width="52" height="60" fill="#d98c84" />
          <polygon points="-16,98 18,74 52,98" fill="#462b58" />
          <rect x="14" y="114" width="13" height="14" fill="#ffe8a3" />

          <rect x="44" y="102" width="84" height="54" fill="#f5c77e" />
          <polygon points="34,104 86,72 138,104" fill="#462b58" />
          <rect x="64" y="116" width="14" height="15" fill="#704a7d" />
          <rect x="92" y="116" width="14" height="15" fill="#ffe8a3" />

          <rect x="128" y="84" width="70" height="72" fill="#b48cd4" />
          <polygon points="118,86 163,56 208,86" fill="#3a234b" />
          <rect x="146" y="104" width="14" height="16" fill="#ffe8a3" />
          <rect x="170" y="104" width="14" height="16" fill="#633f78" />

          <rect x="198" y="106" width="90" height="50" fill="#ea8f7f" />
          <polygon points="188,108 243,78 298,108" fill="#462b58" />
          <rect x="220" y="118" width="13" height="14" fill="#ffe8a3" />
          <rect x="252" y="118" width="13" height="14" fill="#704a7d" />

          <rect x="288" y="96" width="82" height="60" fill="#f9d682" />
          <polygon points="278,98 329,68 380,98" fill="#3a234b" />
          <rect x="308" y="112" width="14" height="15" fill="#ffe8a3" />
          <rect x="336" y="112" width="14" height="15" fill="#633f78" />

          <rect x="370" y="88" width="58" height="68" fill="#b48cd4" />
          <polygon points="360,90 399,60 438,90" fill="#462b58" />
          <rect x="386" y="108" width="14" height="16" fill="#ffe8a3" />
        </g>
        {showBunting && (
          <g>
            <path d="M -6 14 Q 112 72 268 -4" fill="none" stroke="#3b234d" strokeWidth="1.7" />
            <polygon points="48,37 64,41 53,56" fill="#fff7e6" />
            <polygon points="94,45 111,45 103,61" fill="#fff7e6" />
            <polygon points="146,39 162,34 157,51" fill="#fff7e6" />
          </g>
        )}
      </svg>
    );
  }

  if (preset === 'kampung-malam') {
    return (
      <svg
        viewBox="0 0 420 156"
        className={`h-full w-full object-cover ${className}`}
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="malamSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1f1a43" />
            <stop offset="100%" stopColor="#3c3170" />
          </linearGradient>
        </defs>
        <rect width="420" height="156" fill="url(#malamSky)" />
        {/* Moon */}
        <circle cx="312" cy="52" r="28" fill="#ffe694" />
        <circle cx="324" cy="44" r="24" fill="#2c2459" />
        {/* Stars */}
        <circle cx="48" cy="34" r="2.2" fill="#fff3c4" />
        <circle cx="98" cy="22" r="1.8" fill="#fff3c4" />
        <circle cx="152" cy="38" r="2.4" fill="#fff3c4" />
        <circle cx="212" cy="26" r="1.9" fill="#fff3c4" />
        <circle cx="256" cy="50" r="1.6" fill="#fff3c4" />
        <circle cx="372" cy="28" r="2.3" fill="#fff3c4" />
        <circle cx="388" cy="60" r="1.5" fill="#fff3c4" />
        {/* Houses */}
        <g>
          <rect x="-8" y="96" width="52" height="60" fill="#5e4b8a" />
          <polygon points="-16,98 18,74 52,98" fill="#181333" />
          <rect x="14" y="114" width="13" height="14" fill="#ffd86b" />

          <rect x="44" y="102" width="84" height="54" fill="#4f4078" />
          <polygon points="34,104 86,72 138,104" fill="#14102b" />
          <rect x="64" y="116" width="14" height="15" fill="#ffd86b" />
          <rect x="92" y="116" width="14" height="15" fill="#322852" />

          <rect x="128" y="84" width="70" height="72" fill="#6a5699" />
          <polygon points="118,86 163,56 208,86" fill="#181333" />
          <rect x="146" y="104" width="14" height="16" fill="#ffd86b" />
          <rect x="170" y="104" width="14" height="16" fill="#ffd86b" />

          <rect x="198" y="106" width="90" height="50" fill="#594580" />
          <polygon points="188,108 243,78 298,108" fill="#14102b" />
          <rect x="220" y="118" width="13" height="14" fill="#ffd86b" />
          <rect x="252" y="118" width="13" height="14" fill="#322852" />

          <rect x="288" y="96" width="82" height="60" fill="#6d5799" />
          <polygon points="278,98 329,68 380,98" fill="#181333" />
          <rect x="308" y="112" width="14" height="15" fill="#ffd86b" />
          <rect x="336" y="112" width="14" height="15" fill="#ffd86b" />

          <rect x="370" y="88" width="58" height="68" fill="#4f4078" />
          <polygon points="360,90 399,60 438,90" fill="#14102b" />
          <rect x="386" y="108" width="14" height="16" fill="#ffd86b" />
        </g>
        {showBunting && (
          <g>
            <path d="M -6 14 Q 112 72 268 -4" fill="none" stroke="#ffd86b" strokeWidth="1.4" opacity="0.8" />
            <circle cx="52" cy="40" r="3.2" fill="#ffe99f" />
            <circle cx="102" cy="46" r="3.2" fill="#ffe99f" />
            <circle cx="154" cy="39" r="3.2" fill="#ffe99f" />
            <circle cx="204" cy="24" r="3.2" fill="#ffe99f" />
          </g>
        )}
      </svg>
    );
  }

  if (preset === 'bukit-pastel') {
    return (
      <svg
        viewBox="0 0 420 156"
        className={`h-full w-full object-cover ${className}`}
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <rect width="420" height="156" fill="#d9eef9" />
        <circle cx="322" cy="54" r="34" fill="#ffe27a" />
        <circle cx="72" cy="48" r="18" fill="#ffffff" opacity="0.85" />
        <circle cx="94" cy="44" r="22" fill="#ffffff" opacity="0.85" />
        <circle cx="118" cy="50" r="16" fill="#ffffff" opacity="0.85" />
        <path d="M -10 120 Q 95 66 225 112 Q 330 148 430 96 L 430 156 L -10 156 Z" fill="#b7e2ba" />
        <path d="M -10 132 Q 115 92 250 128 Q 345 154 430 118 L 430 156 L -10 156 Z" fill="#8ecf9c" />
        <circle cx="62" cy="116" r="13" fill="#5aa878" />
        <rect x="60" y="122" width="4" height="16" fill="#5c4033" />
        <circle cx="364" cy="110" r="16" fill="#5aa878" />
        <rect x="362" y="120" width="4" height="18" fill="#5c4033" />
        {showBunting && <BuntingOverlay />}
      </svg>
    );
  }

  if (preset === 'awan-ceria') {
    return (
      <svg
        viewBox="0 0 420 156"
        className={`h-full w-full object-cover ${className}`}
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="awanSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9cd5ff" />
            <stop offset="100%" stopColor="#e2f2ff" />
          </linearGradient>
        </defs>
        <rect width="420" height="156" fill="url(#awanSky)" />
        <circle cx="290" cy="64" r="38" fill="#ffe175" />
        <g fill="#ffffff">
          <circle cx="36" cy="144" r="36" />
          <circle cx="88" cy="136" r="42" />
          <circle cx="152" cy="148" r="38" />
          <circle cx="212" cy="142" r="46" />
          <circle cx="278" cy="150" r="40" />
          <circle cx="342" cy="138" r="44" />
          <circle cx="404" cy="146" r="38" />
        </g>
        {showBunting && <BuntingOverlay />}
      </svg>
    );
  }

  // Default: 'kampung-pagi' — exact Figma Warga Sebelah illustration!
  return (
    <svg
      viewBox="0 0 420 156"
      className={`h-full w-full object-cover ${className}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      {/* Lavender Sky */}
      <rect width="420" height="156" fill="#c5b8f7" />
      {/* Warm Yellow Sun upper-right behind houses */}
      <circle cx="308" cy="62" r="46" fill="#fde27a" />
      {/* Row of flat geometric kampung houses */}
      <g>
        {/* Far-left peach house */}
        <rect x="-12" y="102" width="56" height="54" fill="#f5b09a" />
        <polygon points="-22,104 16,74 54,104" fill="#43326e" />
        <rect x="18" y="119" width="14" height="14" fill="#715e96" />

        {/* Short yellow house */}
        <rect x="44" y="106" width="82" height="50" fill="#fbd877" />
        <polygon points="34,108 85,78 136,108" fill="#43326e" />
        <rect x="64" y="121" width="14" height="14" fill="#715e96" />
        <rect x="92" y="121" width="14" height="14" fill="#715e96" />

        {/* Taller lavender house */}
        <rect x="126" y="84" width="70" height="72" fill="#b4a2e8" />
        <polygon points="116,86 161,56 206,86" fill="#43326e" />
        <rect x="142" y="103" width="14" height="14" fill="#715e96" />

        {/* Mid-right peach house */}
        <rect x="196" y="106" width="96" height="50" fill="#f4ad96" />
        <polygon points="186,108 244,78 302,108" fill="#43326e" />
        <rect x="260" y="120" width="14" height="14" fill="#715e96" />

        {/* Right yellow house */}
        <rect x="292" y="96" width="82" height="60" fill="#fce089" />
        <polygon points="282,98 333,68 384,98" fill="#43326e" />
        <rect x="312" y="116" width="14" height="14" fill="#715e96" />
        <rect x="340" y="116" width="14" height="14" fill="#715e96" />

        {/* Far-right cropped lavender house */}
        <rect x="374" y="86" width="58" height="70" fill="#b4a2e8" />
        <polygon points="364,88 403,58 442,88" fill="#43326e" />
        <rect x="394" y="106" width="14" height="14" fill="#715e96" />
      </g>
      {showBunting && <BuntingOverlay />}
    </svg>
  );
}

export function BannerView({ banner }: { banner: BannerConfig }) {
  const heightClass =
    banner.height === 'compact'
      ? 'h-[128px]'
      : banner.height === 'tall'
        ? 'h-[196px]'
        : 'h-[156px]';

  const objectPosClass =
    banner.imagePosition === 'top'
      ? 'object-top'
      : banner.imagePosition === 'bottom'
        ? 'object-bottom'
        : 'object-center';

  return (
    <div className={`relative w-full overflow-hidden ${heightClass}`}>
      {banner.mode === 'image' && banner.imageUrl ? (
        <>
          <img
            src={banner.imageUrl}
            alt="Banner profil"
            className={`h-full w-full object-cover ${objectPosClass}`}
          />
          {banner.imageOverlayOpacity > 0 && (
            <div
              className="absolute inset-0 bg-[#1e1b3a]"
              style={{ opacity: banner.imageOverlayOpacity }}
            />
          )}
          {banner.showBunting && <BuntingOverlay />}
        </>
      ) : banner.mode === 'gradient' ? (
        <div
          className="relative h-full w-full"
          style={{
            background: `linear-gradient(135deg, ${banner.gradientFrom} 0%, ${banner.gradientTo} 100%)`,
          }}
        >
          {banner.showBunting && <BuntingOverlay />}
        </div>
      ) : (
        <BannerPresetArtwork preset={banner.preset} showBunting={banner.showBunting} />
      )}
    </div>
  );
}

export function MascotSvg({ mascot }: { mascot: MascotPresetId }) {
  if (mascot === 'kucing-kuning') {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <path
          d="M 22 44 L 24 19 L 41 33 Q 50 31 59 33 L 76 19 L 78 44 Q 82 54 78 65 Q 72 80 50 80 Q 28 80 22 65 Q 18 54 22 44 Z"
          fill="#ffe484"
          stroke="#1e1b3a"
          strokeWidth="4.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M 46 33 L 50 41 L 54 33" fill="none" stroke="#c98d2e" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="38" cy="54" rx="3.4" ry="5" fill="#1e1b3a" />
        <ellipse cx="62" cy="54" rx="3.4" ry="5" fill="#1e1b3a" />
        <rect x="27" y="61" width="9" height="4.5" rx="2.2" fill="#f59d93" />
        <rect x="64" y="61" width="9" height="4.5" rx="2.2" fill="#f59d93" />
        <path
          d="M 43 60 Q 46.5 65.5 50 61 Q 53.5 65.5 57 60"
          fill="none"
          stroke="#1e1b3a"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (mascot === 'beruang-krem') {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <circle cx="26" cy="31" r="12" fill="#f8eedb" stroke="#1e1b3a" strokeWidth="4.2" />
        <circle cx="74" cy="31" r="12" fill="#f8eedb" stroke="#1e1b3a" strokeWidth="4.2" />
        <circle cx="26" cy="31" r="5.5" fill="#f5b09a" />
        <circle cx="74" cy="31" r="5.5" fill="#f5b09a" />
        <ellipse cx="50" cy="56" rx="30" ry="25" fill="#f8eedb" stroke="#1e1b3a" strokeWidth="4.2" />
        <ellipse cx="50" cy="61" rx="11" ry="8" fill="#ffffff" />
        <ellipse cx="38" cy="52" rx="3.3" ry="4.5" fill="#1e1b3a" />
        <ellipse cx="62" cy="52" rx="3.3" ry="4.5" fill="#1e1b3a" />
        <ellipse cx="50" cy="58" rx="4.2" ry="3" fill="#1e1b3a" />
        <rect x="27" y="59" width="8.5" height="4" rx="2" fill="#f59d93" />
        <rect x="64.5" y="59" width="8.5" height="4" rx="2" fill="#f59d93" />
      </svg>
    );
  }

  if (mascot === 'burung-biru') {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <path
          d="M 24 62 Q 22 30 50 28 Q 78 30 76 62 Q 74 80 50 80 Q 26 80 24 62 Z"
          fill="#bce2ff"
          stroke="#1e1b3a"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <ellipse cx="50" cy="65" rx="18" ry="12" fill="#ffffff" />
        <ellipse cx="39" cy="50" rx="3.5" ry="4.8" fill="#1e1b3a" />
        <ellipse cx="61" cy="50" rx="3.5" ry="4.8" fill="#1e1b3a" />
        <polygon points="44,56 56,56 50,64" fill="#ffb84d" stroke="#1e1b3a" strokeWidth="2.8" strokeLinejoin="round" />
        <rect x="28" y="57" width="8" height="4" rx="2" fill="#f59d93" />
        <rect x="64" y="57" width="8" height="4" rx="2" fill="#f59d93" />
      </svg>
    );
  }

  // Default: 'kucing-putih' — faithful to the Figma screenshot mascot!
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <path
        d="M 21 46 L 23 19 L 41 33 Q 50 31 59 33 L 77 19 L 79 46 Q 82 58 76 69 Q 69 81 50 81 Q 31 81 24 69 Q 18 58 21 46 Z"
        fill="#ffffff"
        stroke="#1e1b3a"
        strokeWidth="4.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <ellipse cx="38" cy="54" rx="3.4" ry="5.1" fill="#1e1b3a" />
      <ellipse cx="62" cy="54" rx="3.4" ry="5.1" fill="#1e1b3a" />
      <rect x="27" y="61" width="9.5" height="4.8" rx="2.4" fill="#f4a096" />
      <rect x="63.5" y="61" width="9.5" height="4.8" rx="2.4" fill="#f4a096" />
      <path
        d="M 43 60 Q 46.5 66 50 61 Q 53.5 66 57 60"
        fill="none"
        stroke="#1e1b3a"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AvatarView({
  profile,
  size = 92,
}: {
  profile: ProfileConfig;
  size?: number;
}) {
  return (
    <div
      className="flex items-center justify-center overflow-hidden rounded-full shrink-0"
      style={{
        width: size,
        height: size,
        backgroundColor: profile.avatarBgColor,
        border: profile.showAvatarBorder
          ? `2px solid ${profile.avatarBorderColor}`
          : 'none',
      }}
    >
      {profile.avatarMode === 'image' && profile.avatarImageUrl ? (
        <img
          src={profile.avatarImageUrl}
          alt={profile.displayName}
          className="h-full w-full object-cover"
        />
      ) : profile.avatarMode === 'initials' ? (
        <span
          className="font-extrabold tracking-tight select-none"
          style={{
            fontSize: Math.round(size * 0.36),
            color: profile.avatarBorderColor,
          }}
        >
          {(profile.initials || profile.displayName.slice(0, 2) || 'WS').toUpperCase().slice(0, 3)}
        </span>
      ) : (
        <div className="h-[88%] w-[88%]">
          <MascotSvg mascot={profile.mascot} />
        </div>
      )}
    </div>
  );
}

export function ProductThumbArtwork({ preset }: { preset: ProductThumbPresetId }) {
  if (preset === 'latar-kampung') {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <rect width="100" height="100" fill="#c5b8f7" />
        <circle cx="72" cy="40" r="24" fill="#fde27a" />
        <path d="M -4 14 Q 44 38 106 8" fill="none" stroke="#272147" strokeWidth="1.8" />
        <polygon points="18,22 29,25 22,35" fill="#fbf7ea" />
        <polygon points="48,26 59,25 53,36" fill="#fbf7ea" />
        <rect x="0" y="68" width="44" height="32" fill="#f5b09a" />
        <polygon points="-8,70 22,48 52,70" fill="#43326e" />
        <rect x="16" y="79" width="9" height="9" fill="#715e96" />
        <rect x="44" y="62" width="56" height="38" fill="#fbd877" />
        <polygon points="36,64 72,38 108,64" fill="#43326e" />
        <rect x="58" y="74" width="10" height="10" fill="#715e96" />
        <rect x="78" y="74" width="10" height="10" fill="#715e96" />
      </svg>
    );
  }

  if (preset === 'latar-senja') {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <rect width="100" height="100" fill="#f8a488" />
        <circle cx="68" cy="46" r="26" fill="#fff09d" />
        <rect x="0" y="68" width="48" height="32" fill="#d98c84" />
        <polygon points="-8,70 24,48 56,70" fill="#462b58" />
        <rect x="16" y="78" width="10" height="10" fill="#ffe8a3" />
        <rect x="48" y="62" width="52" height="38" fill="#b48cd4" />
        <polygon points="38,64 74,40 110,64" fill="#3a234b" />
        <rect x="64" y="74" width="10" height="10" fill="#ffe8a3" />
      </svg>
    );
  }

  if (preset === 'latar-malam') {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <rect width="100" height="100" fill="#221c4a" />
        <circle cx="70" cy="34" r="16" fill="#ffe694" />
        <circle cx="77" cy="29" r="14" fill="#221c4a" />
        <circle cx="24" cy="28" r="2.2" fill="#fff3c4" />
        <circle cx="44" cy="20" r="1.8" fill="#fff3c4" />
        <rect x="10" y="62" width="40" height="38" fill="#5e4b8a" />
        <polygon points="4,64 30,44 56,64" fill="#14102b" />
        <rect x="24" y="74" width="10" height="10" fill="#ffd86b" />
        <rect x="50" y="68" width="50" height="32" fill="#4f4078" />
        <polygon points="44,70 76,50 106,70" fill="#181333" />
        <rect x="68" y="78" width="9" height="9" fill="#ffd86b" />
      </svg>
    );
  }

  if (preset === 'paket-stiker') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#b8e2f8] p-2">
        <div className="relative h-full w-full rotate-[-6deg] rounded-xl border-2 border-[#1e1b3a] bg-white p-1.5 shadow-[3px_3px_0_0_#1e1b3a]">
          <MascotSvg mascot="kucing-kuning" />
        </div>
      </div>
    );
  }

  if (preset === 'kuas-ilustrasi') {
    return (
      <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
        <rect width="100" height="100" fill="#d9f0d8" />
        <path
          d="M 22 72 Q 38 56 54 62 Q 72 68 82 52"
          fill="none"
          stroke="#6b53d6"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <g transform="rotate(-38 52 46)">
          <rect x="44" y="18" width="14" height="44" rx="4" fill="#ffd86b" stroke="#1e1b3a" strokeWidth="3.2" />
          <path d="M 44 62 L 58 62 L 51 78 Z" fill="#f5b09a" stroke="#1e1b3a" strokeWidth="3.2" strokeLinejoin="round" />
        </g>
      </svg>
    );
  }

  // Default: 'karakter-kucing' — peach rounded square with yellow circle cat mascot
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#f6b09a] p-2">
      <div className="flex h-[88%] w-[88%] items-center justify-center rounded-full border-[1.8px] border-[#1e1b3a] bg-[#ffd86b] p-0.5">
        <MascotSvg mascot="kucing-putih" />
      </div>
    </div>
  );
}

export function ProductThumbView({ product }: { product: ProductItem }) {
  if (product.thumbMode === 'image' && product.thumbImageUrl) {
    return (
      <img
        src={product.thumbImageUrl}
        alt={product.title}
        className="h-full w-full object-cover"
      />
    );
  }
  return <ProductThumbArtwork preset={product.thumbPreset} />;
}

export function FeaturedIcon({
  icon,
  color = '#ffffff',
  size = 18,
}: {
  icon: FeaturedIconId;
  color?: string;
  size?: number;
}) {
  const props = { size, color, strokeWidth: 2 };
  switch (icon) {
    case 'coffee':
      return <Coffee {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'star':
      return <Star {...props} />;
    case 'gift':
      return <Gift {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'bag':
      return <ShoppingBag {...props} />;
    case 'heart':
    default:
      return <Heart {...props} />;
  }
}

export function SocialIcon({
  icon,
  color = '#ffffff',
  size = 18,
}: {
  icon: SocialIconId;
  color?: string;
  size?: number;
}) {
  switch (icon) {
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true">
          <path d="M8.5 6.8v10.4L17.4 12 8.5 6.8z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="16" height="16" rx="4.5" />
          <circle cx="12" cy="12" r="3.6" />
          <circle cx="17" cy="7" r="0.9" fill={color} stroke="none" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true">
          <path d="M16.6 5.8A4.2 4.2 0 0 1 15.2 3h-3v11.6a2.3 2.3 0 1 1-1.6-2.2V9.3a5.3 5.3 0 1 0 4.6 5.3V8.7a7 7 0 0 0 3.8 1.1V6.9a4.1 4.1 0 0 1-2.4-1.1z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true">
          <path d="M17.8 4h2.8l-6.1 7 7.2 9h-5.6l-4.4-5.7L6.7 20H3.9l6.5-7.4L3.5 4h5.8l4 5.2L17.8 4zm-1 14.3h1.5L8.4 5.6H6.7l10.1 12.7z" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M16.8 10.6c-.4-2.8-2.3-4.6-5.2-4.6-3.1 0-5.4 2.5-5.4 6s2.2 6 5.5 6c2.6 0 4.5-1.4 5-3.6" />
          <path d="M14.7 12c0 1.8-.9 3-2.5 3-1.4 0-2.3-.9-2.3-2.2 0-1.4 1.1-2.3 2.9-2.3 1.4 0 2.7.5 3.6 1.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true">
          <path d="M13.5 20v-7.2h2.4l.4-2.8h-2.8V8.2c0-.8.2-1.4 1.4-1.4h1.5V4.3c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8V10H8v2.8h2.5V20h3z" />
        </svg>
      );
    case 'discord':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill={color} aria-hidden="true">
          <path d="M18.9 6.6A14 14 0 0 0 15.5 5.5l-.4.9a12.8 12.8 0 0 0-6.2 0l-.4-.9a14 14 0 0 0-3.4 1.1C3 9.7 2.4 12.7 2.7 15.7a14.2 14.2 0 0 0 4.2 2.1l.9-1.4a9.2 9.2 0 0 1-1.4-.7l.3-.3c2.8 1.3 5.9 1.3 8.6 0l.3.3c-.4.3-.9.5-1.4.7l.9 1.4a14.2 14.2 0 0 0 4.2-2.1c.4-3.5-.6-6.5-2.4-9.1zM9.2 14c-.8 0-1.5-.7-1.5-1.6s.7-1.6 1.5-1.6 1.5.7 1.5 1.6-.7 1.6-1.5 1.6zm5.6 0c-.8 0-1.5-.7-1.5-1.6s.7-1.6 1.5-1.6 1.5.7 1.5 1.6-.7 1.6-1.5 1.6z" />
        </svg>
      );
    case 'whatsapp':
      return <MessageCircle size={size} color={color} strokeWidth={2} />;
    case 'mail':
      return <Mail size={size} color={color} strokeWidth={2} />;
    case 'bag':
      return <ShoppingBag size={size} color={color} strokeWidth={2} />;
    case 'music':
      return <Music size={size} color={color} strokeWidth={2} />;
    case 'heart':
      return <Heart size={size} color={color} strokeWidth={2} />;
    case 'globe':
    default:
      return <Globe size={size} color={color} strokeWidth={2} />;
  }
}


