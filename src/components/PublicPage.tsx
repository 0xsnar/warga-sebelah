import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ProductItem, SiteConfig } from '../types';
import { sanitizeUrl } from '../utils/image';
import {
  AvatarView,
  BannerView,
  FeaturedIcon,
  ProductThumbView,
  SocialIcon,
} from './Artwork';
import { ProductModal } from './ProductModal';

interface PublicPageProps {
  config: SiteConfig;
  previewMode?: boolean;
}

export function PublicPage({
  config,
  previewMode = false,
}: PublicPageProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const visibleProducts = config.products.filter((p) => p.enabled);
  const visibleLinks = config.socialLinks.filter((l) => l.enabled);

  const { theme } = config;

  const content = (
    <div
      className={`relative mx-auto flex w-full flex-col overflow-hidden ${
        previewMode
          ? 'min-h-full max-w-full rounded-[26px]'
          : 'min-h-screen max-w-[430px] sm:min-h-[calc(100vh-3rem)] sm:rounded-[28px] sm:border sm:border-[#1e1b3a]/10 sm:shadow-[0_24px_60px_-20px_rgba(30,27,58,0.16)]'
      }`}
      style={{
        backgroundColor: theme.pageBg,
        color: theme.textColor,
      }}
    >
      {/* Top Banner */}
      <BannerView banner={config.banner} />

      {/* Overlapping Circular Avatar + Profile Heading */}
      <div className="relative z-10 -mt-[46px] flex flex-col items-center px-5">
        <AvatarView profile={config.profile} size={92} />

        <h1
          className="mt-4 text-center text-[27px] font-extrabold leading-tight tracking-[-0.025em]"
          style={{ color: theme.textColor }}
        >
          {config.profile.displayName || 'Nama Profil'}
        </h1>

        {config.profile.bio && (
          <p
            className="mt-1.5 max-w-[300px] text-center text-[13.5px] font-medium leading-snug"
            style={{ color: theme.mutedTextColor }}
          >
            {config.profile.bio}
          </p>
        )}
      </div>

      {/* Main Content */}
      <main className="flex flex-1 flex-col px-5 pb-8 pt-6">
        {/* Featured CTA Button (e.g., Saweria) */}
        {config.featuredLink.enabled && (
          <a
            href={sanitizeUrl(config.featuredLink.url)}
            target={config.featuredLink.openInNewTab ? '_blank' : undefined}
            rel={config.featuredLink.openInNewTab ? 'noopener noreferrer' : undefined}
            className="group flex w-full items-center justify-between gap-3 rounded-[16px] border-[1.5px] px-3 py-2.5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_4px_0_0_#1e1b3a] active:translate-y-0 active:shadow-none"
            style={{
              backgroundColor: config.featuredLink.bgColor,
              borderColor: theme.linkBorderColor,
              color: config.featuredLink.textColor,
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px]"
                style={{ backgroundColor: config.featuredLink.iconBgColor }}
              >
                <FeaturedIcon
                  icon={config.featuredLink.icon}
                  color={config.featuredLink.iconColor}
                  size={18}
                />
              </div>
              <span className="truncate text-[14.5px] font-bold tracking-[-0.01em]">
                {config.featuredLink.label}
              </span>
            </div>
            <ArrowUpRight
              size={18}
              strokeWidth={2.1}
              className="mr-1 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        )}

        {/* Digital Products Section */}
        {visibleProducts.length > 0 && (
          <section className={config.featuredLink.enabled ? 'mt-8' : 'mt-2'}>
            <h2
              className="mb-3.5 text-[19px] font-extrabold tracking-[-0.02em]"
              style={{ color: theme.textColor }}
            >
              {config.productsSectionTitle || 'Guide & Skill'}
            </h2>

            <div className="flex flex-col gap-3.5">
              {visibleProducts.map((product) => {
                const cardInner = (
                  <>
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="h-[78px] w-[78px] shrink-0 overflow-hidden rounded-[16px]">
                        <ProductThumbView product={product} />
                      </div>
                      <div className="min-w-0">
                        <h3
                          className="truncate text-[15.5px] font-extrabold leading-snug tracking-[-0.01em]"
                          style={{ color: theme.textColor }}
                        >
                          {product.title}
                        </h3>
                        <p
                          className="mt-0.5 truncate text-[12.5px] font-medium"
                          style={{ color: theme.mutedTextColor }}
                        >
                          {product.subtitle}
                        </p>
                        <p
                          className="mt-1.5 text-[15px] font-extrabold tracking-[-0.01em]"
                          style={{ color: theme.accentColor }}
                        >
                          {product.price}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      size={19}
                      strokeWidth={2.2}
                      className="mr-1 shrink-0 transition-transform group-hover:translate-x-1"
                      style={{ color: theme.textColor }}
                    />
                  </>
                );

                const cardClass =
                  'group flex w-full cursor-pointer items-center justify-between gap-3 rounded-[20px] border-[1.5px] p-3 text-left transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(30,27,58,0.28)]';

                if (product.directLink) {
                  return (
                    <a
                      key={product.id}
                      href={sanitizeUrl(product.url)}
                      target={
                        sanitizeUrl(product.url).startsWith('http') ? '_blank' : undefined
                      }
                      rel={
                        sanitizeUrl(product.url).startsWith('http')
                          ? 'noopener noreferrer'
                          : undefined
                      }
                      className={cardClass}
                      style={{
                        backgroundColor: theme.cardBg,
                        borderColor: theme.cardBorderColor,
                      }}
                    >
                      {cardInner}
                    </a>
                  );
                }

                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className={cardClass}
                    style={{
                      backgroundColor: theme.cardBg,
                      borderColor: theme.cardBorderColor,
                    }}
                  >
                    {cardInner}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Social / Personal Links Section */}
        {visibleLinks.length > 0 && (
          <section className="mt-8">
            <h2
              className="mb-3.5 text-[19px] font-extrabold tracking-[-0.02em]"
              style={{ color: theme.textColor }}
            >
              {config.linksSectionTitle || 'Temukan aku di sini'}
            </h2>

            <div className="flex flex-col gap-3">
              {visibleLinks.map((link) => (
                <a
                  key={link.id}
                  href={sanitizeUrl(link.url)}
                  target={link.openInNewTab ? '_blank' : undefined}
                  rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  className="group flex w-full items-center justify-between gap-3 rounded-[16px] border-[1.5px] px-3 py-2.5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_4px_0_0_#1e1b3a] active:translate-y-0 active:shadow-none"
                  style={{
                    backgroundColor: theme.linkBg,
                    borderColor: theme.linkBorderColor,
                    color: theme.textColor,
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px]"
                      style={{ backgroundColor: link.iconBgColor }}
                    >
                      <SocialIcon icon={link.icon} color={link.iconColor} size={19} />
                    </div>
                    <span className="truncate text-[14.5px] font-bold tracking-[-0.01em]">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={2.1}
                    className="mr-1 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-auto pt-10 text-center">
          {previewMode ? (
            <p
              className="text-[12px] font-medium"
              style={{ color: theme.mutedTextColor }}
            >
              {config.profile.footerText}
            </p>
          ) : (
            <a
              href="./admin.html"
              className="inline-block cursor-default text-[12px] font-medium no-underline outline-none"
              style={{ color: theme.mutedTextColor }}
            >
              {config.profile.footerText}
            </a>
          )}
        </footer>
      </main>

      {/* Product Detail Modal */}
      {!previewMode && (
        <ProductModal
          product={selectedProduct}
          theme={theme}
          featuredBgColor={config.featuredLink.bgColor}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );

  if (previewMode) {
    return content;
  }

  return (
    <div
      className="relative min-h-screen w-full transition-colors duration-300 sm:py-6"
      style={{ backgroundColor: theme.outerBg }}
    >
      {content}
    </div>
  );
}
