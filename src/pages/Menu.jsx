import { Funnel, FunnelX, ListSortDescending, Search } from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "../animations/gsap";

import snackConfig from "../config/snack.config";
import frenchProducts from "../data/products/fr";
import arabicProducts from "../data/products/ar";
import { useLanguage } from "../localization/LanguageContext";
import ProductGrid from "../components/product/ProductGrid";
import frenchCategories from "../data/categories/fr";
import arabicCategories from "../data/categories/ar";

function Menu() {
  const { t, direction, language } = useLanguage();
  const headerRef = useRef(null);
  const searchRef = useRef(null);
  const filtersButtonRef = useRef(null);
  const filtersRef = useRef(null);
  const sortingRef = useRef(null);
  const productsRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const [visibleCount, setVisibleCount] = useState(8);

  const products = language === "ar" ? arabicProducts : frenchProducts;
  const categories = language === "ar" ? arabicCategories : frenchCategories;

  // Filter products by search query
  const filteredProducts = products.filter((product) => {
    const query = searchQuery.trim().toLocaleLowerCase();

    if (!query) return true;

    return (
      product.name.toLocaleLowerCase().includes(query) ||
      product.description.toLocaleLowerCase().includes(query)
    );
  });

  const categoryFilteredProducts = filteredProducts.filter((product) => {
    if (selectedCategories.length === 0) return true;

    return selectedCategories.includes(product.categoryId);
  });

  const priceFilteredProducts = categoryFilteredProducts.filter((product) => {
    const matchesMinPrice =
      minPrice === "" || product.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || product.price <= Number(maxPrice);

    return matchesMinPrice && matchesMaxPrice;
  });

  const sortedProducts = [...priceFilteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.price - b.price;

      case "price-desc":
        return b.price - a.price;

      case "name-asc":
        return a.name.localeCompare(b.name);

      default:
        return 0;
    }
  });

  const visibleProducts = sortedProducts.slice(0, visibleCount);

  const hasMoreProducts = visibleCount < sortedProducts.length;

  //---------------------------------------------------------------------------------------------------- 
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) return;

      const cards = gsap.utils.toArray(".product-card", productsRef.current);

      gsap.from(cards, {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.2,
        clearProps: "transform,opacity",
      });
    },
    {
      scope: productsRef,
    },
  );

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from("[data-menu-header-item]", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "back.out",
      });
    },
    { scope: headerRef },
  );
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion) return;

      gsap.from([searchRef.current, sortingRef.current], {
        y: 5,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.25,
      });
    },
    { scope: searchRef },
  );

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const isDesktop = window.matchMedia("(min-width: 768px)").matches;

      if (prefersReducedMotion || !isDesktop) return;

      gsap.fromTo(
        filtersRef.current,
        {
          autoAlpha: 0,
          y: 30,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        },
      );
    },
    { scope: filtersRef },
  );

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const isDesktop = window.matchMedia("(min-width: 768px)").matches;

      if (prefersReducedMotion || isDesktop || !showFilters) return;

      gsap.fromTo(
        filtersRef.current,
        {
          autoAlpha: 0,
          y: 15,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.4,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
        },
      );
    },
    {
      dependencies: [showFilters],
      scope: filtersRef,
      revertOnUpdate: true,
    },
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(max-width: 767px)", () => {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        if (prefersReducedMotion) return;

        gsap.fromTo(
          filtersButtonRef.current,
          {
            y: 20,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            delay: 0.3,
            ease: "power3.out",
            clearProps: "opacity,visibility,transform",
          },
        );
      });

      return () => mm.revert();
    },
    { scope: filtersButtonRef },
  );
//---------------------------------------------------------------------------------------------------- 

  useEffect(() => {
    setVisibleCount(8);
  }, [searchQuery, selectedCategories, minPrice, maxPrice, sortBy, language]);

  //---------------------------------------------------------------------------------------------------- 
  return (
    <section
      dir={direction}
      className="min-h-screen bg-[var(--color-background)] px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Menu Header */}
        <div ref={headerRef} className="mb-10 text-center">
          <span
            data-menu-header-item
            className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[var(--color-primary)]"
          >
            {snackConfig.identity.name}
          </span>
          <h1
            data-menu-header-item
            className="font-[var(--font-heading)] text-4xl font-bold text-[var(--color-text)] md:text-5xl"
          >
            {t("menu.title")}
          </h1>
          <p
            data-menu-header-item
            className="mx-auto mt-4 max-w-2xl text-[var(--color-muted)]"
          >
            {t("menu.subtitle")}
          </p>
        </div>

        {/* Search */}
        <div ref={searchRef} className="mb-5 flex w-full items-center gap-3 ">
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={t("menu.searchPlaceholder")}
            aria-label={t("menu.searchPlaceholder")}
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3.5 text-sm text-[var(--color-text)] outline-none transition focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10"
          />
          {!searchQuery && (
            <span
              className={`text-[var(--color-muted)] absolute ${
                direction === "rtl" ? "left-10" : "right-10"
              }`}
            >
              <Search size={18} />
            </span>
          )}
        </div>

        {/* Mobile Filters Button */}
        <button
          ref={filtersButtonRef}
          type="button"
          onClick={() => setShowFilters((current) => !current)}
          aria-expanded={showFilters}
          className="mb-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm font-semibold text-[var(--color-text)] transition hover:border-[var(--color-primary)] md:hidden"
        >
          {t("menu.filters")}
          <span>
            {showFilters ? <FunnelX size={15} /> : <Funnel size={15} />}
          </span>
        </button>

        {/* Menu Content */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[260px_minmax(0,1fr)]">
          {/* Filters Sidebar */}
          <aside
            ref={filtersRef}
            className={`${
              showFilters ? "block" : "hidden"
            } rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:sticky md:top-28 md:block md:self-start`}
          >
            {/* Category Filter */}
            <div className="mb-8">
              <h2 className="mb-4 text-sm font-bold text-[var(--color-text)]">
                {t("menu.filterByCategory")}
              </h2>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => {
                  const isSelected = selectedCategories.includes(category.id);

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategories((current) =>
                          current.includes(category.id)
                            ? current.filter((id) => id !== category.id)
                            : [...current, category.id],
                        );
                      }}
                      aria-pressed={isSelected}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        isSelected
                          ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                          : "border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
                      }`}
                    >
                      {category.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h2 className="mb-4 text-sm font-bold text-[var(--color-text)]">
                {t("menu.filterByPrice")}
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="min-price"
                    className="mb-2 block text-xs font-medium text-[var(--color-muted)]"
                  >
                    {t("menu.minimumPrice")}
                  </label>

                  <input
                    id="min-price"
                    type="number"
                    min="0"
                    value={minPrice}
                    onChange={(event) => setMinPrice(event.target.value)}
                    placeholder="0"
                    className="w-full min-w-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-3 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="max-price"
                    className="mb-2 block text-xs font-medium text-[var(--color-muted)]"
                  >
                    {t("menu.maximumPrice")}
                  </label>

                  <input
                    id="max-price"
                    type="number"
                    min="0"
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(event.target.value)}
                    placeholder="100"
                    className="w-full min-w-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-3 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
                  />
                </div>
              </div>

              <p className="mt-2 text-xs text-[var(--color-muted)]">
                {t("menu.priceCurrency")}
              </p>
            </div>
          </aside>

          {/* Products Area */}
          <div className="min-w-0">
            {/* Sorting + Products Count */}
            <div
              ref={sortingRef}
              className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="w-full sm:max-w-64">
                <label
                  htmlFor="sort-products"
                  className="mb-2 block text-xs font-semibold text-[var(--color-muted)]"
                >
                  <span className="flex items-center gap-1">
                    <ListSortDescending size={15} />
                    {t("menu.sortBy")}
                  </span>
                </label>

                <select
                  id="sort-products"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
                >
                  <option value="default">{t("menu.sortDefault")}</option>
                  <option value="price-asc">{t("menu.priceLowToHigh")}</option>
                  <option value="price-desc">{t("menu.priceHighToLow")}</option>
                  <option value="name-asc">{t("menu.nameAToZ")}</option>
                </select>
              </div>
              <p className="text-sm font-medium text-[var(--color-muted)]  ">
                {sortedProducts.length} {t("menu.productsCount")}
              </p>
            </div>

            {/* Products */}
            {sortedProducts.length > 0 ? (
              <>
               <div ref={productsRef}>
                <ProductGrid products={visibleProducts} variant="compact" />
              </div>
                {hasMoreProducts && (
                  <div className="mt-10 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((current) => current + 8)}
                      className="rounded-full bg-[var(--color-primary)] px-8 py-3 font-semibold text-white transition-colors duration-300 hover:bg-[var(--color-secondary)]"
                    >
                      {t("menu.loadMore")}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-16 text-center">
                <p className="text-lg font-semibold text-[var(--color-text)]">
                  {t("menu.noResults")}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Menu;
