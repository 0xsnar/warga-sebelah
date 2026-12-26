import { ArrowUpRight, X } from 'lucide-react';
import type { ProductItem, ThemeConfig } from '../types';
import { sanitizeUrl } from '../utils/image';
import { ProductThumbView } from './Artwork';

interface ProductModalProps {
  product: ProductItem | null;
  theme: ThemeConfig;
  featuredBgColor: string;
  onClose: () => void;
}

export function ProductModal({
  product,
  theme,
  featuredBgColor,
  onClose,
}: ProductModalProps) {
  if (!product) return null;

  const targetUrl = sanitizeUrl(product.url);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e1b3a]/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative w-full max-w-[380px] overflow-hidden rounded-[24px] border-2 shadow-[0_20px_50px_rgba(30,27,58,0.28)]"
        style={{
          backgroundColor: theme.pageBg,
          borderColor: theme.linkBorderColor,
          color: theme.textColor,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="absolute right-3.5 top-3.5 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-[1.5px] bg-white/90 text-[#1e1b3a] transition-transform hover:scale-105"
          style={{ borderColor: theme.linkBorderColor }}
        >
          <X size={16} />
        </button>

        <div className="p-5">
          <div className="flex items-center gap-4">
            <div className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[18px]">
              <ProductThumbView product={product} />
            </div>
            <div className="min-w-0 pr-6">
              <h3
                id="product-modal-title"
                className="text-[19px] font-extrabold leading-tight"
                style={{ color: theme.textColor }}
              >
                {product.title}
              </h3>
              <p
                className="mt-1 text-[13px] font-medium"
                style={{ color: theme.mutedTextColor }}
              >
                {product.subtitle}
              </p>
              <p
                className="mt-1.5 text-[18px] font-extrabold"
                style={{ color: theme.accentColor }}
              >
                {product.price}
              </p>
            </div>
          </div>

          {product.description && (
            <p
              className="mt-4 text-[14px] leading-relaxed"
              style={{ color: theme.mutedTextColor }}
            >
              {product.description}
            </p>
          )}

          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href={targetUrl}
              target={targetUrl.startsWith('http') ? '_blank' : undefined}
              rel={targetUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex w-full items-center justify-center gap-2 rounded-[16px] border-[1.5px] border-[#1e1b3a] px-4 py-3 text-[14.5px] font-bold text-[#1e1b3a] transition-all hover:-translate-y-0.5 hover:shadow-[0_4px_0_0_#1e1b3a] active:translate-y-0 active:shadow-none"
              style={{ backgroundColor: featuredBgColor }}
            >
              <span>{product.ctaLabel || 'Buka Produk'}</span>
              <ArrowUpRight size={17} strokeWidth={2.2} />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-full cursor-pointer rounded-[14px] py-2 text-[13px] font-semibold transition-opacity hover:opacity-75"
              style={{ color: theme.mutedTextColor }}
            >
              Kembali ke halaman
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
