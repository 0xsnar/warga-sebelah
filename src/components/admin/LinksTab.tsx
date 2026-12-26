import { useRef, useState, type ChangeEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  FeaturedIconId,
  FeaturedLinkConfig,
  ProductItem,
  SocialIconId,
  SocialLinkItem,
} from '../../types';
import { compressImageFile } from '../../utils/image';
import {
  FeaturedIcon,
  PRODUCT_THUMB_PRESETS,
  ProductThumbArtwork,
  ProductThumbView,
  SocialIcon,
} from '../Artwork';

interface LinksTabProps {
  featuredLink: FeaturedLinkConfig;
  products: ProductItem[];
  socialLinks: SocialLinkItem[];
  onChangeFeatured: (next: FeaturedLinkConfig) => void;
  onChangeProducts: (next: ProductItem[]) => void;
  onChangeSocialLinks: (next: SocialLinkItem[]) => void;
}

const FEATURED_ICONS: Array<{ id: FeaturedIconId; label: string }> = [
  { id: 'heart', label: 'Hati' },
  { id: 'coffee', label: 'Kopi' },
  { id: 'sparkles', label: 'Kilau' },
  { id: 'star', label: 'Bintang' },
  { id: 'gift', label: 'Hadiah' },
  { id: 'zap', label: 'Cepat' },
  { id: 'bag', label: 'Belanja' },
];

const SOCIAL_ICONS: Array<{ id: SocialIconId; label: string; color: string }> = [
  { id: 'youtube', label: 'YouTube', color: '#ef3e42' },
  { id: 'instagram', label: 'Instagram', color: '#1e1b3a' },
  { id: 'tiktok', label: 'TikTok', color: '#111111' },
  { id: 'twitter', label: 'X / Twitter', color: '#14171a' },
  { id: 'whatsapp', label: 'WhatsApp', color: '#25a85f' },
  { id: 'threads', label: 'Threads', color: '#1e1b3a' },
  { id: 'facebook', label: 'Facebook', color: '#1877f2' },
  { id: 'discord', label: 'Discord', color: '#5865f2' },
  { id: 'globe', label: 'Website', color: '#6b53d6' },
  { id: 'mail', label: 'Email', color: '#e06d53' },
  { id: 'bag', label: 'Toko', color: '#f29f05' },
  { id: 'music', label: 'Musik', color: '#e84393' },
  { id: 'heart', label: 'Dukungan', color: '#e5536b' },
];

function moveItem<T>(list: T[], index: number, delta: number): T[] {
  const target = index + delta;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

export function LinksTab({
  featuredLink,
  products,
  socialLinks,
  onChangeFeatured,
  onChangeProducts,
  onChangeSocialLinks,
}: LinksTabProps) {
  const [expandedProductId, setExpandedProductId] = useState<string | null>(
    products[0]?.id ?? null
  );
  const [expandedLinkId, setExpandedLinkId] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState('');
  const thumbInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  function addProduct() {
    const newItem: ProductItem = {
      id: `prod-${Date.now()}`,
      enabled: true,
      title: 'Produk Digital Baru',
      subtitle: '10 file • PNG',
      price: 'Rp25.000',
      description: 'Tambahkan deskripsi singkat mengenai isi paket dan cara menggunakannya.',
      url: 'https://saweria.co/wargasebelah',
      directLink: false,
      ctaLabel: 'Pesan Sekarang',
      thumbMode: 'preset',
      thumbPreset: 'paket-stiker',
      thumbImageUrl: '',
    };
    onChangeProducts([...products, newItem]);
    setExpandedProductId(newItem.id);
  }

  function updateProduct(id: string, patch: Partial<ProductItem>) {
    onChangeProducts(products.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  function removeProduct(id: string) {
    onChangeProducts(products.filter((p) => p.id !== id));
    if (expandedProductId === id) setExpandedProductId(null);
  }

  async function handleProductThumbUpload(id: string, e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await compressImageFile(file, {
        maxWidth: 240,
        maxHeight: 240,
        quality: 0.76,
      });
      updateProduct(id, { thumbMode: 'image', thumbImageUrl: dataUrl });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Gagal mengunggah gambar.');
    } finally {
      e.target.value = '';
    }
  }

  function addSocialLink() {
    const newItem: SocialLinkItem = {
      id: `link-${Date.now()}`,
      enabled: true,
      label: 'Ikuti di TikTok',
      url: 'https://tiktok.com/@wargasebelah',
      icon: 'tiktok',
      iconBgColor: '#111111',
      iconColor: '#ffffff',
      openInNewTab: true,
    };
    onChangeSocialLinks([...socialLinks, newItem]);
    setExpandedLinkId(newItem.id);
  }

  function updateSocialLink(id: string, patch: Partial<SocialLinkItem>) {
    onChangeSocialLinks(
      socialLinks.map((l) => (l.id === id ? { ...l, ...patch } : l))
    );
  }

  function removeSocialLink(id: string) {
    onChangeSocialLinks(socialLinks.filter((l) => l.id !== id));
    if (expandedLinkId === id) setExpandedLinkId(null);
  }

  return (
    <div className="space-y-5">
      {/* Featured CTA Button */}
      <div className="space-y-3.5 rounded-[20px] border border-[#e4dff2] bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">
              Tombol Utama (CTA)
            </h3>
            <p className="text-[12px] text-[#625d73]">
              Tombol sorotan kuning di bawah bio (misal: Saweria / Trakteer).
            </p>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-[12px] font-bold text-[#1e1b3a]">
            <input
              type="checkbox"
              checked={featuredLink.enabled}
              onChange={(e) =>
                onChangeFeatured({ ...featuredLink, enabled: e.target.checked })
              }
              className="h-4 w-4 accent-[#6b53d6]"
            />
            <span>Aktif</span>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
              Teks tombol
            </label>
            <input
              type="text"
              value={featuredLink.label}
              onChange={(e) =>
                onChangeFeatured({ ...featuredLink, label: e.target.value })
              }
              className="w-full rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-[13.5px] font-semibold text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
            />
          </div>
          <div>
            <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
              URL tujuan
            </label>
            <input
              type="url"
              value={featuredLink.url}
              onChange={(e) =>
                onChangeFeatured({ ...featuredLink, url: e.target.value })
              }
              placeholder="https://saweria.co/..."
              className="w-full rounded-[12px] border border-[#d6d0e8] px-3 py-2 text-[13px] text-[#1e1b3a] outline-none focus:border-[#1e1b3a]"
            />
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-[12px] font-bold text-[#1e1b3a]">
            Ikon tombol
          </span>
          <div className="flex flex-wrap gap-1.5">
            {FEATURED_ICONS.map((item) => {
              const selected = featuredLink.icon === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeFeatured({ ...featuredLink, icon: item.id })}
                  title={item.label}
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] border-[1.5px] transition-all ${
                    selected
                      ? 'border-[#1e1b3a] bg-[#1e1b3a] text-white'
                      : 'border-[#d6d0e8] bg-white text-[#1e1b3a] hover:border-[#1e1b3a]/50'
                  }`}
                >
                  <FeaturedIcon
                    icon={item.id}
                    color={selected ? '#ffffff' : '#1e1b3a'}
                    size={16}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <label className="flex items-center gap-2 text-[12px] font-bold text-[#625d73]">
            <span>Warna tombol</span>
            <input
              type="color"
              value={featuredLink.bgColor}
              onChange={(e) =>
                onChangeFeatured({ ...featuredLink, bgColor: e.target.value })
              }
              className="h-7 w-9 cursor-pointer rounded border border-[#d6d0e8]"
            />
          </label>
          <label className="flex items-center gap-2 text-[12px] font-bold text-[#625d73]">
            <span>Kotak ikon</span>
            <input
              type="color"
              value={featuredLink.iconBgColor}
              onChange={(e) =>
                onChangeFeatured({ ...featuredLink, iconBgColor: e.target.value })
              }
              className="h-7 w-9 cursor-pointer rounded border border-[#d6d0e8]"
            />
          </label>
          <label className="flex items-center gap-2 text-[12px] font-bold text-[#625d73]">
            <span>Warna teks</span>
            <input
              type="color"
              value={featuredLink.textColor}
              onChange={(e) =>
                onChangeFeatured({ ...featuredLink, textColor: e.target.value })
              }
              className="h-7 w-9 cursor-pointer rounded border border-[#d6d0e8]"
            />
          </label>
        </div>
      </div>

      {/* Digital Products */}
      <div className="space-y-3 rounded-[20px] border border-[#e4dff2] bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">Produk Digital</h3>
            <p className="text-[12px] text-[#625d73]">
              Tambah, edit, atur urutan, atau sembunyikan produk.
            </p>
          </div>
          <button
            type="button"
            onClick={addProduct}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border-[1.5px] border-[#1e1b3a] bg-[#ffd86b] px-3 py-1.5 text-[12.5px] font-bold text-[#1e1b3a] hover:-translate-y-0.5"
          >
            <Plus size={15} />
            <span>Tambah</span>
          </button>
        </div>

        {uploadError && (
          <p className="text-[12px] font-semibold text-[#c93b3b]">{uploadError}</p>
        )}

        <div className="space-y-2.5">
          {products.map((product, index) => {
            const expanded = expandedProductId === product.id;
            return (
              <div
                key={product.id}
                className={`overflow-hidden rounded-[16px] border transition-colors ${
                  expanded
                    ? 'border-[#1e1b3a] bg-[#fbf7ea]/45'
                    : 'border-[#e4dff2] bg-white'
                } ${!product.enabled ? 'opacity-65' : ''}`}
              >
                {/* Header Row */}
                <div className="flex items-center gap-2.5 p-2.5">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[10px]">
                    <ProductThumbView product={product} />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedProductId(expanded ? null : product.id)
                    }
                    className="min-w-0 flex-1 cursor-pointer text-left"
                  >
                    <div className="truncate text-[13.5px] font-extrabold text-[#1e1b3a]">
                      {product.title}
                    </div>
                    <div className="truncate text-[11.5px] text-[#625d73]">
                      {product.subtitle} •{' '}
                      <span className="font-bold text-[#6b53d6]">{product.price}</span>
                    </div>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        onChangeProducts(moveItem(products, index, -1))
                      }
                      disabled={index === 0}
                      title="Geser ke atas"
                      className="cursor-pointer rounded-lg p-1.5 text-[#625d73] hover:bg-[#efeaf8] disabled:opacity-30"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeProducts(moveItem(products, index, 1))
                      }
                      disabled={index === products.length - 1}
                      title="Geser ke bawah"
                      className="cursor-pointer rounded-lg p-1.5 text-[#625d73] hover:bg-[#efeaf8] disabled:opacity-30"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateProduct(product.id, { enabled: !product.enabled })
                      }
                      title={product.enabled ? 'Sembunyikan' : 'Tampilkan'}
                      className="cursor-pointer rounded-lg p-1.5 text-[#625d73] hover:bg-[#efeaf8]"
                    >
                      {product.enabled ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedProductId(expanded ? null : product.id)
                      }
                      className="cursor-pointer rounded-lg p-1.5 text-[#1e1b3a] hover:bg-[#efeaf8]"
                    >
                      {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                </div>

                {/* Expanded Editor */}
                {expanded && (
                  <div className="space-y-3 border-t border-[#e4dff2] bg-white p-3.5">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
                          Judul produk
                        </label>
                        <input
                          type="text"
                          value={product.title}
                          onChange={(e) =>
                            updateProduct(product.id, { title: e.target.value })
                          }
                          className="w-full rounded-[10px] border border-[#d6d0e8] px-3 py-1.5 text-[13px] font-semibold outline-none focus:border-[#1e1b3a]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
                          Harga
                        </label>
                        <input
                          type="text"
                          value={product.price}
                          onChange={(e) =>
                            updateProduct(product.id, { price: e.target.value })
                          }
                          placeholder="Rp39.000"
                          className="w-full rounded-[10px] border border-[#d6d0e8] px-3 py-1.5 text-[13px] font-semibold outline-none focus:border-[#1e1b3a]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
                          Info singkat / Format
                        </label>
                        <input
                          type="text"
                          value={product.subtitle}
                          onChange={(e) =>
                            updateProduct(product.id, { subtitle: e.target.value })
                          }
                          placeholder="12 karakter • PNG"
                          className="w-full rounded-[10px] border border-[#d6d0e8] px-3 py-1.5 text-[13px] outline-none focus:border-[#1e1b3a]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
                          Label tombol beli
                        </label>
                        <input
                          type="text"
                          value={product.ctaLabel}
                          onChange={(e) =>
                            updateProduct(product.id, { ctaLabel: e.target.value })
                          }
                          placeholder="Pesan Paket Ini"
                          className="w-full rounded-[10px] border border-[#d6d0e8] px-3 py-1.5 text-[13px] outline-none focus:border-[#1e1b3a]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
                        URL pembelian / download
                      </label>
                      <input
                        type="url"
                        value={product.url}
                        onChange={(e) =>
                          updateProduct(product.id, { url: e.target.value })
                        }
                        placeholder="https://..."
                        className="w-full rounded-[10px] border border-[#d6d0e8] px-3 py-1.5 text-[13px] outline-none focus:border-[#1e1b3a]"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
                        Deskripsi (muncul di popup detail)
                      </label>
                      <textarea
                        rows={2}
                        value={product.description}
                        onChange={(e) =>
                          updateProduct(product.id, { description: e.target.value })
                        }
                        className="w-full resize-none rounded-[10px] border border-[#d6d0e8] px-3 py-1.5 text-[12.5px] outline-none focus:border-[#1e1b3a]"
                      />
                    </div>

                    {/* Thumbnail Picker */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[12px] font-bold text-[#1e1b3a]">
                          Thumbnail Produk
                        </span>
                        <div>
                          <input
                            ref={(el) => {
                              thumbInputRefs.current[product.id] = el;
                            }}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleProductThumbUpload(product.id, e)}
                            className="hidden"
                          />
                          <button
                            type="button"
                            onClick={() => thumbInputRefs.current[product.id]?.click()}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-[10px] border border-[#1e1b3a] bg-[#fbf7ea] px-2.5 py-1 text-[11.5px] font-bold text-[#1e1b3a]"
                          >
                            <Upload size={12} />
                            <span>Unggah Gambar</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                        {PRODUCT_THUMB_PRESETS.map((preset) => {
                          const active =
                            product.thumbMode === 'preset' &&
                            product.thumbPreset === preset.id;
                          return (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() =>
                                updateProduct(product.id, {
                                  thumbMode: 'preset',
                                  thumbPreset: preset.id,
                                })
                              }
                              title={preset.label}
                              className={`aspect-square cursor-pointer overflow-hidden rounded-[10px] border-2 transition-all ${
                                active
                                  ? 'border-[#1e1b3a] scale-105'
                                  : 'border-[#e4dff2] hover:border-[#1e1b3a]/40'
                              }`}
                            >
                              <ProductThumbArtwork preset={preset.id} />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#efeaf8] pt-2.5">
                      <label className="flex cursor-pointer items-center gap-2 text-[12px] font-semibold text-[#625d73]">
                        <input
                          type="checkbox"
                          checked={product.directLink}
                          onChange={(e) =>
                            updateProduct(product.id, { directLink: e.target.checked })
                          }
                          className="h-3.5 w-3.5 accent-[#6b53d6]"
                        />
                        <span>Langsung buka URL (tanpa popup)</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => removeProduct(product.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-[10px] px-2.5 py-1 text-[12px] font-bold text-[#c93b3b] hover:bg-[#fff0f0]"
                      >
                        <Trash2 size={13} />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {products.length === 0 && (
            <p className="rounded-[14px] border border-dashed border-[#d6d0e8] py-5 text-center text-[13px] text-[#625d73]">
              Belum ada produk. Klik &ldquo;Tambah&rdquo; untuk menambahkan produk digital.
            </p>
          )}
        </div>
      </div>

      {/* Social Links */}
      <div className="space-y-3 rounded-[20px] border border-[#e4dff2] bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-[14px] font-extrabold text-[#1e1b3a]">
              Tautan Sosial &amp; Pribadi
            </h3>
            <p className="text-[12px] text-[#625d73]">
              Daftar link di seksi &ldquo;Temukan aku di sini&rdquo;.
            </p>
          </div>
          <button
            type="button"
            onClick={addSocialLink}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] border-[1.5px] border-[#1e1b3a] bg-[#ffd86b] px-3 py-1.5 text-[12.5px] font-bold text-[#1e1b3a] hover:-translate-y-0.5"
          >
            <Plus size={15} />
            <span>Tambah</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {socialLinks.map((link, index) => {
            const expanded = expandedLinkId === link.id;
            return (
              <div
                key={link.id}
                className={`overflow-hidden rounded-[16px] border transition-colors ${
                  expanded
                    ? 'border-[#1e1b3a] bg-[#fbf7ea]/45'
                    : 'border-[#e4dff2] bg-white'
                } ${!link.enabled ? 'opacity-65' : ''}`}
              >
                <div className="flex items-center gap-2.5 p-2.5">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
                    style={{ backgroundColor: link.iconBgColor }}
                  >
                    <SocialIcon icon={link.icon} color={link.iconColor} size={18} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedLinkId(expanded ? null : link.id)}
                    className="min-w-0 flex-1 cursor-pointer text-left"
                  >
                    <div className="truncate text-[13.5px] font-extrabold text-[#1e1b3a]">
                      {link.label}
                    </div>
                    <div className="truncate text-[11.5px] text-[#625d73]">
                      {link.url}
                    </div>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        onChangeSocialLinks(moveItem(socialLinks, index, -1))
                      }
                      disabled={index === 0}
                      title="Geser ke atas"
                      className="cursor-pointer rounded-lg p-1.5 text-[#625d73] hover:bg-[#efeaf8] disabled:opacity-30"
                    >
                      <ArrowUp size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeSocialLinks(moveItem(socialLinks, index, 1))
                      }
                      disabled={index === socialLinks.length - 1}
                      title="Geser ke bawah"
                      className="cursor-pointer rounded-lg p-1.5 text-[#625d73] hover:bg-[#efeaf8] disabled:opacity-30"
                    >
                      <ArrowDown size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateSocialLink(link.id, { enabled: !link.enabled })
                      }
                      title={link.enabled ? 'Sembunyikan' : 'Tampilkan'}
                      className="cursor-pointer rounded-lg p-1.5 text-[#625d73] hover:bg-[#efeaf8]"
                    >
                      {link.enabled ? <Eye size={14} /> : <EyeOff size={14} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpandedLinkId(expanded ? null : link.id)}
                      className="cursor-pointer rounded-lg p-1.5 text-[#1e1b3a] hover:bg-[#efeaf8]"
                    >
                      {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                </div>

                {expanded && (
                  <div className="space-y-3 border-t border-[#e4dff2] bg-white p-3.5">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
                          Label tautan
                        </label>
                        <input
                          type="text"
                          value={link.label}
                          onChange={(e) =>
                            updateSocialLink(link.id, { label: e.target.value })
                          }
                          className="w-full rounded-[10px] border border-[#d6d0e8] px-3 py-1.5 text-[13px] font-semibold outline-none focus:border-[#1e1b3a]"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[12px] font-bold text-[#1e1b3a]">
                          URL tujuan
                        </label>
                        <input
                          type="url"
                          value={link.url}
                          onChange={(e) =>
                            updateSocialLink(link.id, { url: e.target.value })
                          }
                          placeholder="https://..."
                          className="w-full rounded-[10px] border border-[#d6d0e8] px-3 py-1.5 text-[13px] outline-none focus:border-[#1e1b3a]"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="mb-1.5 block text-[12px] font-bold text-[#1e1b3a]">
                        Pilih ikon platform
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {SOCIAL_ICONS.map((item) => {
                          const selected = link.icon === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              title={item.label}
                              onClick={() =>
                                updateSocialLink(link.id, {
                                  icon: item.id,
                                  iconBgColor: item.color,
                                })
                              }
                              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-[9px] transition-transform hover:scale-105 ${
                                selected
                                  ? 'ring-2 ring-[#1e1b3a] ring-offset-2'
                                  : 'opacity-80 hover:opacity-100'
                              }`}
                              style={{ backgroundColor: item.color }}
                            >
                              <SocialIcon icon={item.id} color="#ffffff" size={16} />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#efeaf8] pt-2.5">
                      <label className="flex items-center gap-2 text-[12px] font-bold text-[#625d73]">
                        <span>Warna kotak ikon</span>
                        <input
                          type="color"
                          value={link.iconBgColor}
                          onChange={(e) =>
                            updateSocialLink(link.id, { iconBgColor: e.target.value })
                          }
                          className="h-7 w-9 cursor-pointer rounded border border-[#d6d0e8]"
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => removeSocialLink(link.id)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-[10px] px-2.5 py-1 text-[12px] font-bold text-[#c93b3b] hover:bg-[#fff0f0]"
                      >
                        <Trash2 size={13} />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {socialLinks.length === 0 && (
            <p className="rounded-[14px] border border-dashed border-[#d6d0e8] py-5 text-center text-[13px] text-[#625d73]">
              Belum ada tautan sosial. Klik &ldquo;Tambah&rdquo; untuk menambahkan link baru.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
