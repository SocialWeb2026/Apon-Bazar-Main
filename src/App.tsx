import { useMemo, useState } from 'react';
import { ArrowRight, Search, ShoppingBag, X } from 'lucide-react';
import {
  Category,
  HERO_IMAGE,
  PRODUCTS,
  Product,
  ProductVariant,
  formatBDT,
} from './data/products';
import { ProductVisual } from './components/ProductVisual';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';

const CATEGORIES: Category[] = ['All', 'Textiles', 'Tableware', 'Pantry'];

export function App() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [recentAddedId, setRecentAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.origin.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalBagCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleAddToBag = (
    product: Product,
    variant: ProductVariant,
    quantity = 1,
  ) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.variant.id === variant.id);
      if (existing) {
        return prev.map((item) =>
          item.variant.id === variant.id
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item,
        );
      }
      return [...prev, { product, variant, quantity }];
    });

    setRecentAddedId(product.id);
    window.setTimeout(() => {
      setRecentAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  const handleUpdateQty = (variantId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.variant.id === variantId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (variantId: string) => {
    setCart((prev) => prev.filter((item) => item.variant.id !== variantId));
  };

  const handleCategoryJump = (category: Category) => {
    setSelectedCategory(category);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#18181B]">
      {/* Slim Dismissible Announcement Bar */}
      {bannerVisible && (
        <div className="bg-[#1B4332] text-white text-xs h-9 px-4 flex items-center justify-center relative">
          <p className="truncate pr-8">
            Complimentary Dhaka &amp; nationwide delivery on orders over ৳2,500 · Cash on Delivery
            available
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss delivery announcement"
            className="absolute right-3 p-1 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Bar Contract: 3 Zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FAF9F7]/95 backdrop-blur-sm border-b border-[#E5E3DD]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#top"
            className="font-display text-xl font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0"
          >
            Apon Bazar
          </a>

          {/* Zone 2: 4 single-line text nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#524F49]"
          >
            <button
              type="button"
              onClick={() => handleCategoryJump('All')}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Collection
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('Textiles')}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Textiles
            </button>
            <button
              type="button"
              onClick={() => handleCategoryJump('Pantry')}
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Pantry
            </button>
            <a
              href="#craft"
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Our Craft
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <button
            type="button"
            onClick={() => setBagOpen(true)}
            className="h-10 px-4 rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>
              Bag (<span className="tabular-nums">{totalBagCount}</span>)
            </span>
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="max-w-7xl mx-auto px-6 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#64615B]">
                Dhaka · Sonargaon · Sylhet
              </p>

              <h1
                className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#18181B] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Everyday objects shaped by Bangladeshi hands.
              </h1>

              <p className="text-base text-[#524F49] leading-relaxed max-w-lg">
                Apon Bazar brings together handloom Jamdani cotton, hammered Dhamrai brassware,
                river-clay tableware, and single-origin harvests directly from regional guilds.
              </p>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <a
                  href="#collection"
                  className="h-11 px-6 rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#craft"
                  className="text-sm font-medium text-[#18181B] hover:text-[#1B4332] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  How we source
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/9] lg:h-full lg:min-h-[420px] rounded-xl overflow-hidden bg-[#EFECE6] border border-[#E5E3DD]">
                <img
                  src={HERO_IMAGE}
                  alt="Handcrafted terracotta vessels, woven jute basket, hammered brass tray, and folded indigo textiles"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection Grid */}
        <section
          id="collection"
          className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-16 border-t border-[#E5E3DD]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#18181B]">
                Curated Collection
              </h2>
              <p className="text-sm text-[#64615B]">
                Small-batch goods ready for dispatch with Cash on Delivery nationwide.
              </p>
            </div>

            {/* Interactive Filter Controls, Search & Sort */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div
                role="tablist"
                aria-label="Product categories"
                className="flex items-center gap-1 p-1 bg-[#F3F2EE] border border-[#E5E3DD] rounded-lg overflow-x-auto"
              >
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#18181B] shadow-xs'
                          : 'text-[#64615B] hover:text-[#18181B]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#64615B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search craft or origin..."
                  aria-label="Search products"
                  className="h-9 pl-9 pr-3 w-full sm:w-52 rounded-lg bg-white border border-[#E5E3DD] text-xs text-[#18181B] placeholder:text-[#8A867E] focus:outline-none focus:border-[#1B4332]"
                />
              </div>

              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                }
                className="h-9 px-3 rounded-lg bg-white border border-[#E5E3DD] text-xs font-medium text-[#18181B] focus:outline-none focus:border-[#1B4332]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center border border-[#E5E3DD] rounded-xl bg-white space-y-3">
              <p className="font-display text-lg text-[#18181B]">No matching items found</p>
              <p className="text-sm text-[#64615B]">
                Try clearing your search filter or switching back to All categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-[#1B4332] text-white hover:bg-[#143326] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => {
                const isAdded = recentAddedId === product.id;
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col justify-between bg-white border border-[#E5E3DD] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="text-left focus-visible:outline-2 focus-visible:outline-[#1B4332]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE6]">
                        <ProductVisual product={product} className="w-full h-full" />
                      </div>

                      <div className="p-5 space-y-2">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#64615B]">
                          <span className="truncate">
                            {product.category} · {product.origin}
                          </span>
                          <span className="shrink-0 font-medium text-[#1B4332]">
                            {product.statusText}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-semibold text-[#18181B] leading-snug">
                          {product.name}
                        </h3>
                      </div>
                    </button>

                    <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-3">
                      <span className="text-[15px] font-semibold text-[#18181B] tabular-nums">
                        {formatBDT(product.price)}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleAddToBag(product, product.variants[0], 1)}
                        className={`h-9 px-4 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          isAdded
                            ? 'bg-[#1B4332] text-white'
                            : 'bg-[#F3F2EE] text-[#18181B] hover:bg-[#1B4332] hover:text-white'
                        }`}
                      >
                        {isAdded ? 'Added to Bag' : 'Add to Bag'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 3: Craftsmanship & Provenance */}
        <section
          id="craft"
          className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-16 border-t border-[#E5E3DD]"
        >
          <div className="max-w-2xl mb-10 space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#18181B]">
              Crafted close to the source
            </h2>
            <p className="text-sm sm:text-base text-[#524F49] leading-relaxed">
              Every piece in Apon Bazar is commissioned directly from family workshops and single-estate
              cooperatives, without middlemen markups.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-4">
            <div className="space-y-2 pt-4 border-t border-[#E5E3DD]">
              <h3 className="text-base font-semibold text-[#18181B]">
                01. Direct Loom &amp; Kiln Partnerships
              </h3>
              <p className="text-sm text-[#64615B] leading-relaxed">
                We partner year-round with weaving families in Sonargaon and potters in Rajshahi,
                guaranteeing fair per-piece compensation upfront.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#E5E3DD]">
              <h3 className="text-base font-semibold text-[#18181B]">
                02. Verified Single-Origin Pantry
              </h3>
              <p className="text-sm text-[#64615B] leading-relaxed">
                Honey and loose-leaf tea harvests are bottled and sealed at peak season with clear
                batch origins and zero artificial blending.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#E5E3DD]">
              <h3 className="text-base font-semibold text-[#18181B]">
                03. Reliable Nationwide Dispatch
              </h3>
              <p className="text-sm text-[#64615B] leading-relaxed">
                Double-cushioned plastic-free packaging for ceramics and brassware, with Cash on
                Delivery across all 64 districts.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5E3DD] bg-[#F3F2EE]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#64615B]">
          <div className="space-y-1">
            <p className="font-display text-base font-semibold text-[#18181B]">Apon Bazar</p>
            <p>Artisan Textiles, Tableware &amp; Pantry Goods · Dhaka, Bangladesh</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#collection" className="hover:text-[#18181B] transition-colors">
              Collection
            </a>
            <a href="#craft" className="hover:text-[#18181B] transition-colors">
              Our Craft
            </a>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="hover:text-[#18181B] transition-colors"
            >
              Shopping Bag
            </button>
            <span>© 2026 Apon Bazar</span>
          </div>
        </div>
      </footer>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <CartDrawer
        isOpen={bagOpen}
        items={cart}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </div>
  );
}

export default App;
