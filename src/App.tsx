import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Leaf,
  Menu,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  User,
  X,
} from 'lucide-react';
import { BagDrawer, type BagItem } from './components/BagDrawer';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { ProductModal } from './components/ProductModal';
import { RoutineModal } from './components/RoutineModal';
import { RuhiLogo } from './components/RuhiLogo';
import { IMAGES, PRODUCTS, TESTIMONIALS, type Product } from './data/ruhiData';

const STORAGE_KEY = 'ruhi_bag_items_v1';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Array<{ id: string; quantity: number; unitPrice: number }>;
        return parsed
          .map((entry) => {
            const product = PRODUCTS.find((p) => p.id === entry.id);
            return product ? { product, quantity: entry.quantity, unitPrice: entry.unitPrice } : null;
          })
          .filter((item): item is BagItem => item !== null);
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isRoutineOpen, setIsRoutineOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeProductIndex, setActiveProductIndex] = useState(1);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const compact = bagItems.map((i) => ({
        id: i.product.id,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage errors
    }
  }, [bagItems]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToBag = (product: Product, useHeroPrice = false) => {
    const unitPrice = useHeroPrice && product.heroPrice ? product.heroPrice : product.price;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1, unitPrice }];
    });
    setIsBagOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const handleProductCarouselStep = (dir: -1 | 1) => {
    const nextIdx = (activeProductIndex + dir + PRODUCTS.length) % PRODUCTS.length;
    setActiveProductIndex(nextIdx);
    const el = carouselRef.current;
    if (el && el.scrollWidth > el.clientWidth) {
      const card = el.children[nextIdx] as HTMLElement | undefined;
      if (card) {
        el.scrollTo({ left: card.offsetLeft - 16, behavior: 'smooth' });
      }
    }
  };

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNewsletterSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeTestimonial = TESTIMONIALS[testimonialIndex];
  const nextTestimonial = TESTIMONIALS[(testimonialIndex + 1) % TESTIMONIALS.length];
  const heroProduct = PRODUCTS[0];

  return (
    <div id="top" className="min-h-screen bg-[#F3F0EB] text-[#241D1A] selection:bg-[#8B502F] selection:text-white">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#F3F0EB]/95 backdrop-blur-sm border-b border-[#241D1A]/[0.06]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Desktop Left Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#241D1A]">
            <a
              href="#shop"
              className="hover:text-[#8B502F] transition-colors whitespace-nowrap shrink-0"
            >
              Shop
            </a>
            <a
              href="#concerns"
              className="hover:text-[#8B502F] transition-colors whitespace-nowrap shrink-0"
            >
              Skin Concerns
            </a>
            <a
              href="#science"
              className="hover:text-[#8B502F] transition-colors whitespace-nowrap shrink-0"
            >
              Science
            </a>
            <a
              href="#about"
              className="hover:text-[#8B502F] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
          </nav>

          {/* Brand Wordmark */}
          <a
            href="#top"
            className="md:absolute md:left-1/2 md:-translate-x-1/2 whitespace-nowrap shrink-0"
          >
            <RuhiLogo className="text-[24px] sm:text-[28px] text-[#241D1A]" />
          </a>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Open shopping bag (${bagCount} items)`}
              className="relative w-9 h-9 rounded-full border border-[#241D1A]/20 flex items-center justify-center hover:border-[#8B502F] hover:text-[#8B502F] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
              {bagCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#8B502F] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                  {bagCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsRoutineOpen(true)}
              aria-label="Open personal skincare ritual"
              className="hidden md:flex w-9 h-9 rounded-full border border-[#241D1A]/20 items-center justify-center hover:border-[#8B502F] hover:text-[#8B502F] transition-colors cursor-pointer"
            >
              <User className="w-4 h-4" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              className="md:hidden w-10 h-10 flex items-center justify-center text-[#241D1A] cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden bg-[#FAF8F5] border-b border-[#241D1A]/10 px-5 py-4 space-y-1">
            {[
              { label: 'Shop', id: 'shop' },
              { label: 'Skin Concerns', id: 'concerns' },
              { label: 'Science', id: 'science' },
              { label: 'About', id: 'about' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left py-2.5 text-sm font-medium text-[#241D1A] hover:text-[#8B502F] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsRoutineOpen(true);
              }}
              className="w-full text-left py-2.5 text-sm font-medium text-[#8B502F] cursor-pointer"
            >
              3-Step Daily Ritual
            </button>
          </nav>
        )}
      </header>

      <main className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pb-10 space-y-14 sm:space-y-16 lg:space-y-20">
        {/* HERO SECTION */}
        <section aria-label="Featured Skincare">
          {/* Desktop Hero */}
          <div className="hidden md:flex relative rounded-[20px] overflow-hidden min-h-[540px] lg:min-h-[600px] bg-[#9E353E] items-stretch">
            <img
              src={IMAGES.heroStrawberry}
              alt="RUHI Strawberry Glow Gentle Cleanser 150 ml tube"
              referrerPolicy="no-referrer"
              fetchPriority="high"
              decoding="sync"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#5D1A22]/75 via-[#5D1A22]/25 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full flex flex-col justify-between p-10 lg:p-14">
              <div className="max-w-[440px]">
                <h1 className="text-[42px] lg:text-[50px] leading-[1.08] font-medium text-white tracking-[-0.02em] text-balance">
                  A little <span className="font-serif italic font-normal">Fruit,</span>
                  <br />a lot of glow.
                </h1>
                <p className="text-[13px] lg:text-sm text-white/90 leading-relaxed mt-4 max-w-[330px]">
                  {heroProduct.fullDesc}
                </p>
                <a
                  href="#shop"
                  className="mt-7 inline-flex items-center justify-center bg-white text-[#241D1A] hover:bg-[#F6E3D2] text-xs font-medium px-6 py-2.5 rounded-full transition-colors whitespace-nowrap"
                >
                  Explore Products
                </a>
              </div>
            </div>

            {/* Bottom-right floating bestseller card */}
            <div className="absolute right-6 bottom-6 lg:right-8 lg:bottom-8 z-10 w-[265px] bg-[#F6E3D2] rounded-xl p-5 shadow-lg text-[#241D1A]">
              <p className="text-[10px] tracking-[0.08em] uppercase font-medium text-[#6E625C]">
                BESTSELLER
              </p>
              <h2 className="text-[18px] font-medium leading-tight mt-1 text-[#241D1A]">
                {heroProduct.name}
              </h2>
              <p className="text-[11px] text-[#574C47] leading-relaxed mt-2">
                {heroProduct.fullDesc}
              </p>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-xl font-medium text-[#241D1A] tabular-nums">
                  ${(heroProduct.heroPrice ?? heroProduct.price).toFixed(2)}
                </span>
                <span className="text-[11px] text-[#574C47]">150ml</span>
              </div>
              <button
                type="button"
                onClick={() => handleAddToBag(heroProduct, true)}
                className="mt-3 w-full bg-[#8B502F] hover:bg-[#734024] text-white text-xs font-medium py-2.5 rounded-full transition-colors cursor-pointer"
              >
                Shop Now
              </button>
            </div>
          </div>

          {/* Mobile Hero (Replicates mobile mockup layout) */}
          <div className="md:hidden rounded-[20px] overflow-hidden bg-gradient-to-b from-[#B1484E] via-[#9C383F] to-[#8E2F36]">
            <div className="px-5 pt-8 pb-5 text-center">
              <h1 className="text-[36px] leading-[1.06] font-medium text-white tracking-[-0.02em] text-balance">
                A little <span className="font-serif italic font-normal">Fruit,</span>
                <br />a lot of glow.
              </h1>
              <p className="text-xs text-white/90 leading-relaxed mt-3 max-w-[300px] mx-auto">
                {heroProduct.fullDesc}
              </p>
              <a
                href="#shop"
                className="mt-5 w-full inline-flex items-center justify-center bg-white text-[#241D1A] text-xs font-medium py-3 rounded-full"
              >
                Explore Products
              </a>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <img
                src={IMAGES.heroStrawberry}
                alt="RUHI Strawberry Glow Gentle Cleanser 150 ml tube"
                referrerPolicy="no-referrer"
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="mx-3 mb-3 -mt-2 relative z-10 bg-[#F6E3D2] rounded-xl p-5 text-center shadow-md">
              <p className="text-[10px] tracking-[0.08em] uppercase font-medium text-[#6E625C]">
                BESTSELLER
              </p>
              <h2 className="text-xl font-medium mt-1 text-[#241D1A]">{heroProduct.name}</h2>
              <p className="text-xs text-[#574C47] mt-2 leading-relaxed">{heroProduct.fullDesc}</p>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-2xl font-medium text-[#241D1A] tabular-nums">
                  ${(heroProduct.heroPrice ?? heroProduct.price).toFixed(2)}
                </span>
                <span className="text-xs text-[#574C47]">150ml</span>
              </div>
              <button
                type="button"
                onClick={() => handleAddToBag(heroProduct, true)}
                className="mt-3 w-full bg-[#8B502F] hover:bg-[#734024] text-white text-xs font-medium py-3 rounded-full transition-colors cursor-pointer"
              >
                Shop Now
              </button>
            </div>
          </div>
        </section>

        {/* ABOUT RUHI SECTION */}
        <section id="about" className="scroll-mt-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Desktop Left / Mobile Centered Portrait */}
            <div className="md:col-span-4 flex flex-col items-center md:items-start order-2 md:order-1">
              <p className="hidden md:block text-[11px] uppercase tracking-[0.06em] font-medium text-[#241D1A] mb-7">
                ABOUT RUHI
              </p>
              <div className="w-44 h-44 sm:w-48 sm:h-48 lg:w-52 lg:h-52 rounded-2xl overflow-hidden shadow-sm -rotate-3 bg-[#E4DDD5] md:ml-6">
                <img
                  src={IMAGES.aboutPortrait}
                  alt="Woman applying RUHI skincare cream to glowing freckled skin"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Right Editorial Prose + Metrics */}
            <div className="md:col-span-8 order-1 md:order-2 text-center md:text-left">
              <p className="md:hidden text-[11px] uppercase tracking-[0.06em] font-medium text-[#241D1A] mb-3">
                ABOUT RUHI
              </p>
              <p className="text-xl sm:text-2xl lg:text-[26px] leading-[1.35] font-normal text-[#241D1A] max-w-[680px] mx-auto md:mx-0">
                RUHI began with a simple belief: skincare should feel honest, gentle, and effortless.
                We create thoughtfully designed skincare essentials that bring everyday care closer to
                your skin&apos;s natural glow.
              </p>

              <div className="hidden md:grid mt-10 grid-cols-3 gap-8 max-w-[520px]">
                <div>
                  <p className="text-[32px] font-serif italic text-[#241D1A] leading-none tabular-nums">
                    01+
                  </p>
                  <p className="text-[11px] text-[#6E625C] mt-2">Signature Collection</p>
                </div>
                <div>
                  <p className="text-[32px] font-serif italic text-[#241D1A] leading-none tabular-nums">
                    100%
                  </p>
                  <p className="text-[11px] text-[#6E625C] mt-2">Skin-First Philosophy</p>
                </div>
                <div>
                  <p className="text-[32px] font-serif italic text-[#241D1A] leading-none">
                    Daily
                  </p>
                  <p className="text-[11px] text-[#6E625C] mt-2">Rituals of Care</p>
                </div>
              </div>
            </div>

            {/* Mobile Stats below portrait */}
            <div className="md:hidden order-3 grid grid-cols-3 gap-3 pt-2 text-center">
              <div>
                <p className="text-2xl font-serif italic text-[#241D1A] leading-none tabular-nums">
                  01+
                </p>
                <p className="text-[11px] text-[#6E625C] mt-1.5">Signature Collection</p>
              </div>
              <div>
                <p className="text-2xl font-serif italic text-[#241D1A] leading-none tabular-nums">
                  100%
                </p>
                <p className="text-[11px] text-[#6E625C] mt-1.5">Skin-First Philosophy</p>
              </div>
              <div>
                <p className="text-2xl font-serif italic text-[#241D1A] leading-none">
                  Daily
                </p>
                <p className="text-[11px] text-[#6E625C] mt-1.5">Rituals of Care</p>
              </div>
            </div>
          </div>
        </section>

        {/* YOUR DAILY SKIN RITUAL — PRODUCT CAROUSEL */}
        <section id="shop" className="scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div className="text-center sm:text-left">
              <h2 className="text-[28px] sm:text-[32px] font-medium tracking-[-0.02em] text-[#241D1A]">
                Your daily skin <span className="font-serif italic font-normal">Ritual</span>
              </h2>
              <p className="text-xs text-[#6E625C] mt-1.5 max-w-md mx-auto sm:mx-0 leading-relaxed">
                Fresh fruit. Thoughtful care. Naturally radiant skin. Discover the RUHI essentials
                your skin will love.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => handleProductCarouselStep(-1)}
                aria-label="Previous product"
                className="w-9 h-9 rounded-full border border-[#241D1A]/25 flex items-center justify-center text-[#241D1A] hover:border-[#8B502F] hover:text-[#8B502F] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleProductCarouselStep(1)}
                aria-label="Next product"
                className="w-9 h-9 rounded-full bg-[#8B502F] hover:bg-[#734024] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar"
          >
            {PRODUCTS.map((product, idx) => {
              const isHighlighted = activeProductIndex === idx;
              return (
                <article
                  key={product.id}
                  onMouseEnter={() => setActiveProductIndex(idx)}
                  className="shrink-0 w-[78%] sm:w-[56%] md:w-auto snap-start flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="group relative aspect-square rounded-2xl overflow-hidden bg-[#EAE5DF] cursor-pointer text-left"
                    aria-label={`View details for ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="text-center mt-4 px-2">
                    <h3 className="text-base font-medium text-[#241D1A]">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="hover:text-[#8B502F] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <p className="text-[11px] text-[#6E625C] mt-1 leading-relaxed min-h-[32px]">
                      {product.shortDesc}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between pt-2">
                    <span className="text-sm font-medium text-[#241D1A] tabular-nums">
                      ${product.price.toFixed(2)}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] text-[#6E625C] tabular-nums">
                      <span className="inline-flex items-center gap-0.5 text-[#241D1A]" aria-hidden="true">
                        {[...Array(5)].map((_, sIdx) => (
                          <Star key={sIdx} className="w-2.5 h-2.5 fill-[#241D1A] text-[#241D1A]" />
                        ))}
                      </span>
                      <span>({product.reviewsCount})</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToBag(product)}
                    className={`mt-3 w-full py-2.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      isHighlighted
                        ? 'bg-[#8B502F] text-white hover:bg-[#734024]'
                        : 'bg-transparent border border-[#241D1A]/25 text-[#241D1A] hover:bg-[#8B502F] hover:text-white hover:border-[#8B502F]'
                    }`}
                  >
                    Shop Now
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* ELEVATED CARE FOR EVERYDAY SKIN */}
        <section id="science" className="scroll-mt-20">
          <div className="bg-[#FAF8F5] rounded-[24px] p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 text-center lg:text-left">
                <h2 className="text-[28px] sm:text-[34px] leading-[1.15] font-medium text-[#241D1A] text-balance">
                  Elevated care
                  <br />
                  for <span className="font-serif italic font-normal">Everyday</span> skin
                </h2>
                <p className="text-xs sm:text-[13px] text-[#6E625C] leading-relaxed mt-4 max-w-[330px] mx-auto lg:mx-0">
                  Skincare shouldn&apos;t feel complicated. RUHI brings together fruit-inspired
                  cleansers, nourishing creams, and everyday essentials to make your skin ritual feel
                  simple, gentle, and refreshing.
                </p>
                <a
                  href="#shop"
                  className="mt-6 w-full sm:w-auto inline-flex items-center justify-center bg-[#8B502F] hover:bg-[#734024] text-white text-xs font-medium px-8 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  Shop RUHI
                </a>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-3.5">
                {/* Tile 1: Designed for Real Skin */}
                <div className="bg-[#F3EFEA] rounded-xl p-4 aspect-square flex flex-col justify-between">
                  <div className="w-8 h-8 rounded-full bg-[#8B502F] text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-medium text-[#241D1A] leading-snug text-right">
                    Designed for
                    <br />
                    Real Skin
                  </p>
                </div>

                {/* Tile 2: Editorial Skin Photo */}
                <div className="rounded-xl overflow-hidden aspect-square bg-[#E4DDD5]">
                  <img
                    src={IMAGES.aboutPortrait}
                    alt="Glowing natural skin nourished with daily moisturizer"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Tile 3: Visible Results, Simplified */}
                <div className="bg-[#F3EFEA] rounded-xl p-4 aspect-square flex flex-col justify-between order-4 sm:order-3">
                  <div className="w-8 h-8 rounded-full bg-[#8B502F] text-white flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-medium text-[#241D1A] leading-snug text-right">
                    Visible Results,
                    <br />
                    Simplified
                  </p>
                </div>

                {/* Tile 4: Dewy Cheek Photo */}
                <div className="rounded-xl overflow-hidden aspect-square bg-[#E4DDD5] order-3 sm:order-4">
                  <img
                    src={IMAGES.bottomBanner}
                    alt="Dewy radiant cheekbone texture"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Tile 5: Science Meets Nature */}
                <div className="bg-[#F3EFEA] rounded-xl p-4 aspect-square flex flex-col justify-between order-5">
                  <div className="w-8 h-8 rounded-full bg-[#8B502F] text-white flex items-center justify-center">
                    <Leaf className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-medium text-[#241D1A] leading-snug text-center sm:text-right">
                    Science Meets
                    <br />
                    Nature
                  </p>
                </div>

                {/* Tile 6: Clear Skin Portrait */}
                <div className="rounded-xl overflow-hidden aspect-square bg-[#E4DDD5] order-6">
                  <img
                    src={IMAGES.beforeAfter}
                    alt="Clear healthy skin complexion"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-right-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BEFORE/AFTER + CARE THAT FEELS UNIQUELY YOU */}
        <section id="concerns" className="scroll-mt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-6">
              <BeforeAfterSlider />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-5">
              {/* Top Card: Care that feels uniquely you */}
              <div className="bg-[#FAF8F5] rounded-2xl p-7 sm:p-9 flex flex-col items-center justify-center text-center flex-1">
                <div className="flex items-center -space-x-2.5">
                  <img
                    src={IMAGES.aboutPortrait}
                    alt="RUHI community member applying cream"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#FAF8F5]"
                  />
                  <img
                    src={IMAGES.bottomBanner}
                    alt="RUHI luminous skin result"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-full object-cover border-2 border-[#FAF8F5]"
                  />
                  <img
                    src={IMAGES.beforeAfter}
                    alt="RUHI clear skin portrait"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-11 h-11 rounded-full object-cover object-right-top border-2 border-[#FAF8F5]"
                  />
                </div>

                <h3 className="text-xl sm:text-[22px] font-medium text-[#241D1A] mt-5">
                  Care that feels uniquely you.
                </h3>
                <p className="text-xs text-[#6E625C] mt-2 max-w-[290px] leading-relaxed">
                  Thoughtfully chosen skincare essentials for your skin&apos;s everyday needs.
                </p>
              </div>

              {/* Bottom Card: 3+ Everyday Skincare Essentials */}
              <div className="bg-[#FAF8F5] rounded-2xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[250px]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-2xl font-medium text-[#241D1A] tabular-nums">3+</p>
                    <p className="text-[11px] text-[#6E625C] mt-0.5">
                      Everyday Skincare Essentials
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProductIndex(0);
                          scrollToSection('shop');
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-[#EFECE6] hover:bg-[#E5DFD6] text-[11px] font-medium text-[#241D1A] transition-colors cursor-pointer"
                      >
                        Fruit-Inspired Care
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsRoutineOpen(true)}
                        className="px-3.5 py-1.5 rounded-full bg-[#EFECE6] hover:bg-[#E5DFD6] text-[11px] font-medium text-[#241D1A] transition-colors cursor-pointer"
                      >
                        Gentle Daily Rituals
                      </button>
                    </div>
                  </div>

                  {/* Botanical Daisy Illustration */}
                  <svg
                    viewBox="0 0 120 120"
                    className="w-24 h-24 sm:w-28 sm:h-28 shrink-0"
                    aria-hidden="true"
                  >
                    <g transform="translate(60,60)">
                      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                        <ellipse
                          key={deg}
                          cx="0"
                          cy="-34"
                          rx="11"
                          ry="22"
                          fill="#F5C954"
                          transform={`rotate(${deg})`}
                        />
                      ))}
                      <circle cx="0" cy="0" r="19" fill="#E3973B" />
                    </g>
                  </svg>
                </div>

                <p className="font-serif italic text-[36px] sm:text-[46px] leading-none text-[#CFC8BE] mt-6 select-none">
                  Glow, Naturally
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY PEOPLE LOVE RUHI — TESTIMONIALS */}
        <section aria-label="Customer Testimonials">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <h2 className="text-[28px] sm:text-[34px] leading-[1.15] font-medium text-[#241D1A]">
              Why people <span className="font-serif italic font-normal">Love</span>
              <br />
              RUHI
            </h2>
            <p className="text-[11px] sm:text-xs text-[#6E625C] max-w-[270px] leading-relaxed">
              Skincare shouldn&apos;t be complicated. Our focused formulas provide visible results
              while respecting your skin&apos;s balance.
            </p>
          </div>

          <div className="bg-[#FAF8F5] rounded-2xl p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="md:col-span-4 aspect-square md:aspect-auto md:min-h-[300px] rounded-xl overflow-hidden bg-[#EAE5DF]">
              <img
                src={activeTestimonial.image}
                alt={`Customer portrait of ${activeTestimonial.name}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover ${activeTestimonial.imagePosition ?? 'object-center'}`}
              />
            </div>

            <div className="md:col-span-8 flex flex-col justify-between py-1">
              <div className="flex items-center justify-between">
                {/* Editorial Quote Mark */}
                <svg
                  viewBox="0 0 40 32"
                  className="w-8 h-7 text-[#241D1A]/30"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M15 4H6C4.9 4 4 4.9 4 6V15C4 16.1 4.9 17 6 17H12V22C12 24.8 9.8 27 7 27H6V30H7C11.4 30 15 26.4 15 22V4ZM36 4H27C25.9 4 25 4.9 25 6V15C25 16.1 25.9 17 27 17H33V22C33 24.8 30.8 27 28 27H27V30H28C32.4 30 36 26.4 36 22V4Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    aria-label="Previous testimonial"
                    className="w-9 h-9 rounded-full border border-[#241D1A]/20 flex items-center justify-center text-[#241D1A] hover:border-[#8B502F] hover:text-[#8B502F] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTestimonial}
                    aria-label="Next testimonial"
                    className="w-9 h-9 rounded-full bg-[#8B502F] hover:bg-[#734024] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="my-6">
                <blockquote className="text-lg sm:text-xl lg:text-[22px] leading-[1.4] font-normal text-[#241D1A]">
                  &ldquo;{activeTestimonial.quote}&rdquo;
                </blockquote>
                <p className="text-xs font-medium text-[#6E625C] mt-4">
                  - {activeTestimonial.name}
                  <span className="mx-1.5 text-[#6E625C]/50">·</span>
                  <span className="font-normal">{activeTestimonial.skinType}</span>
                </p>
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={handleNextTestimonial}
                  className="group inline-flex items-center gap-3 text-right cursor-pointer"
                >
                  <div>
                    <span className="block text-[10px] text-[#6E625C] group-hover:text-[#8B502F] transition-colors">
                      Next Slide &rarr;
                    </span>
                    <span className="block text-xs font-medium text-[#241D1A]">
                      {nextTestimonial.name}
                    </span>
                  </div>
                  <div className="w-20 h-14 rounded-lg overflow-hidden bg-[#EAE5DF] border border-[#241D1A]/10">
                    <img
                      src={nextTestimonial.image}
                      alt={nextTestimonial.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${nextTestimonial.imagePosition ?? 'object-center'}`}
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM ATMOSPHERIC BANNER */}
        <section aria-label="Call to Action">
          <div className="relative rounded-[20px] overflow-hidden min-h-[260px] sm:min-h-[320px] flex flex-col items-center justify-center text-center px-6 py-12 bg-[#5A3E2E]">
            <img
              src={IMAGES.bottomBanner}
              alt="Dewy radiant skin with golden serum drop"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-[#241D1A]/35 pointer-events-none" aria-hidden="true" />
            <div className="relative z-10 max-w-lg mx-auto">
              <h2 className="text-[28px] sm:text-[38px] font-medium text-white leading-[1.15] text-balance">
                Step into softer skin
                <br />
                with simpler <span className="font-serif italic font-normal">Rituals</span>
              </h2>
              <a
                href="#shop"
                className="mt-6 inline-flex items-center justify-center bg-white text-[#241D1A] hover:bg-[#F6E3D2] text-xs font-medium px-7 py-2.5 rounded-full transition-colors whitespace-nowrap"
              >
                Shop RUHI
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#49140E] text-white rounded-[20px] p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-10 border-b border-white/10">
            <div className="lg:col-span-5">
              <RuhiLogo className="text-[28px] text-white" />
              <p className="text-xs text-white/75 mt-2.5 max-w-[260px] leading-relaxed">
                Get in touch, we&apos;re here to help you find your everyday skincare essentials.
              </p>

              {newsletterSubscribed ? (
                <div className="mt-5 inline-flex items-center gap-2 bg-[#5E2119] text-[#F6E3D2] text-xs px-4 py-2.5 rounded-full border border-white/15">
                  <Check className="w-3.5 h-3.5" />
                  <span>Thank you for subscribing to RUHI rituals.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="mt-5 flex items-center bg-[#5E2119] rounded-full p-1 max-w-[320px] border border-white/10"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-transparent text-xs text-white placeholder:text-white/55 px-4 py-2 focus:outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    className="bg-[#963420] hover:bg-[#AB3E27] text-white text-[11px] font-medium px-4 py-2 rounded-full transition-colors shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-7 lg:text-right flex flex-col lg:items-end justify-center">
              <a
                href="mailto:support@ruhi.com"
                className="text-[32px] sm:text-[42px] lg:text-[48px] font-medium tracking-[-0.02em] leading-[1.06] text-white hover:text-[#F6E3D2] transition-colors"
              >
                support@ruhi.
                <br className="hidden lg:inline" />
                com
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] text-white/65">&copy; 2026 RUHI. All Rights Reserved</p>

            <nav
              aria-label="Footer navigation"
              className="bg-white text-[#241D1A] rounded-full px-5 py-2 flex items-center gap-5 text-[11px] font-medium"
            >
              <a href="#shop" className="hover:text-[#8B502F] transition-colors whitespace-nowrap">
                Shop
              </a>
              <a href="#concerns" className="hover:text-[#8B502F] transition-colors whitespace-nowrap">
                Skin Concerns
              </a>
              <a href="#science" className="hover:text-[#8B502F] transition-colors whitespace-nowrap">
                Science
              </a>
              <a href="#about" className="hover:text-[#8B502F] transition-colors whitespace-nowrap">
                About
              </a>
            </nav>
          </div>
        </footer>
      </main>

      {/* Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />
      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearBag={handleClearBag}
      />
      <RoutineModal
        isOpen={isRoutineOpen}
        onClose={() => setIsRoutineOpen(false)}
        onAddToBag={handleAddToBag}
      />
    </div>
  );
}
