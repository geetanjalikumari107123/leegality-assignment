import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { AppHeader } from "../components/AppHeader";
import { FiltersPanel } from "../components/FiltersPanel";
import { ProductCard } from "../components/ProductCard";
import { StatusBlock } from "../components/StatusBlock";
import { Pagination } from "../components/Pagination";
import {
  fetchCategories,
  fetchProducts,
  fetchProductsByCategory,
} from "../lib/api";
import { categoryLabel, categorySlug } from "../lib/format";
import type { Category, Filters, Product } from "../types";

const PAGE_SIZE = 8;
const FILTER_STORAGE_KEY = "leegality-product-filters";

const defaultFilters: Filters = {
  category: "",
  minPrice: "",
  maxPrice: "",
  brands: [],
};

const browseCategories = [
  "smartphones",
  "laptops",
  "mens-watches",
  "womens-shoes",
  "motorcycle",
  "mens-shirts",
  "fragrances",
  "womens-bags",
];

function readStoredFilters(): Filters {
  try {
    const stored = localStorage.getItem(FILTER_STORAGE_KEY);
    return stored
      ? { ...defaultFilters, ...JSON.parse(stored) }
      : defaultFilters;
  } catch {
    return defaultFilters;
  }
}

function normalizeSearchValue(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function buildBrowseProducts(products: Product[]) {
  const selected = browseCategories
    .map((category) =>
      products.find((product) => product.category === category),
    )
    .filter((product): product is Product => Boolean(product));
  const selectedIds = new Set(selected.map((product) => product.id));
  return [
    ...selected,
    ...products.filter((product) => !selectedIds.has(product.id)),
  ];
}

function searchMatchesCategory(searchTerm: string, categories: Category[]) {
  const normalizedSearch = normalizeSearchValue(searchTerm);
  if (!normalizedSearch) return false;

  return categories.some((category) => {
    const slug = normalizeSearchValue(categorySlug(category));
    const label = normalizeSearchValue(categoryLabel(category));
    return (
      slug.includes(normalizedSearch) ||
      label.includes(normalizedSearch) ||
      normalizedSearch.includes(slug)
    );
  });
}

type ProductListingPageProps = {
  onOpenProduct: (id: number) => void;
};

export function ProductListingPage({ onOpenProduct }: ProductListingPageProps) {
  const [filters, setFilters] = useState<Filters>(() => readStoredFilters());
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryProducts, setCategoryProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearchInput, setDebouncedSearchInput] = useState("");
  const [appliedSearchTerm, setAppliedSearchTerm] = useState("");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(filters));
  }, [filters]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearchInput(searchInput.trim());
    }, 500);

    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitialData() {
      setLoading(true);
      setError("");
      try {
        const [categoryData, productData] = await Promise.all([
          fetchCategories(controller.signal),
          fetchProducts(controller.signal),
        ]);
        setCategories(categoryData);
        setAllProducts(productData);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Something went wrong.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadInitialData();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!filters.category) return;

    const controller = new AbortController();

    async function loadCategory() {
      setLoading(true);
      setError("");
      try {
        setCategoryProducts(
          await fetchProductsByCategory(filters.category, controller.signal),
        );
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Something went wrong.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadCategory();
    return () => controller.abort();
  }, [filters.category]);

  const categorySearchApplied = searchMatchesCategory(
    appliedSearchTerm,
    categories,
  );
  const showFilters =
    appliedSearchTerm.trim() !== "" ||
    filters.category !== "" ||
    filters.minPrice !== "" ||
    filters.maxPrice !== "" ||
    filters.brands.length > 0;
  const products = filters.category
    ? categoryProducts
    : showFilters
      ? allProducts
      : buildBrowseProducts(allProducts);

  const availableBrands = useMemo(() => {
    return Array.from(
      new Set(
        products
          .map((product) => product.brand)
          .filter((brand): brand is string => Boolean(brand)),
      ),
    ).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const min =
      filters.minPrice === ""
        ? Number.NEGATIVE_INFINITY
        : Number(filters.minPrice);
    const max =
      filters.maxPrice === ""
        ? Number.POSITIVE_INFINITY
        : Number(filters.maxPrice);
    const normalizedSearch = appliedSearchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        normalizedSearch === "" ||
        product.title.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch) ||
        (product.brand ?? "").toLowerCase().includes(normalizedSearch);
      const matchesPrice = product.price >= min && product.price <= max;
      const matchesBrand =
        filters.brands.length === 0 ||
        filters.brands.includes(product.brand ?? "");
      return matchesSearch && matchesPrice && matchesBrand;
    });
  }, [
    appliedSearchTerm,
    filters.brands,
    filters.maxPrice,
    filters.minPrice,
    products,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE),
  );
  const visibleProducts = filteredProducts.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const updateFilters = (nextFilters: Filters) => {
    setFilters(nextFilters);
    setPage(1);
  };

  const submitSearch = () => {
    setAppliedSearchTerm(debouncedSearchInput || searchInput.trim());
    setPage(1);
  };

  const resetFilters = () => {
    updateFilters(defaultFilters);
    setSearchInput("");
    setDebouncedSearchInput("");
    setAppliedSearchTerm("");
    setIsMobileFilterOpen(false);
  };

  return (
    <>
      <AppHeader
        searchValue={searchInput}
        categories={categories}
        selectedCategory={filters.category}
        onCategoryChange={(category) =>
          updateFilters({ ...filters, category, brands: [] })
        }
        onSearchValueChange={setSearchInput}
        onSearchSubmit={submitSearch}
        showFilterButton={showFilters}
        onFilterClick={() => setIsMobileFilterOpen(true)}
      />

      {showFilters && (
        <div className="mobile-filter-subheader">
          <button type="button" onClick={() => setIsMobileFilterOpen(true)}>
            <SlidersHorizontal size={20} aria-hidden="true" />
            <span>Filters</span>
          </button>
          <span>{filteredProducts.length} products found</span>
        </div>
      )}

      <div className="commerce-frame">
        <section
          className={
            showFilters
              ? "listing-layout with-filters"
              : "listing-layout browse-layout"
          }
          aria-label="Product listing"
        >
          {showFilters && (
            <FiltersPanel
              filters={filters}
              categories={categories}
              availableBrands={availableBrands}
              searchTerm={appliedSearchTerm}
              hideCategories={categorySearchApplied || filters.category !== ""}
              isOpen={isMobileFilterOpen}
              onClose={() => setIsMobileFilterOpen(false)}
              onSearchChange={setAppliedSearchTerm}
              onChange={updateFilters}
              onReset={resetFilters}
            />
          )}

          <section className="products-area">
            {showFilters && (
              <div className="products-heading">
                <h2>Filters</h2>
                <span>{filteredProducts.length} products found</span>
              </div>
            )}

            {loading && (
              <StatusBlock
                title="Loading products"
                message="Fetching the latest catalog from DummyJSON."
              />
            )}
            {error && !loading && (
              <StatusBlock title="Could not load catalog" message={error} />
            )}
            {!loading && !error && visibleProducts.length === 0 && (
              <StatusBlock
                title="No products match"
                message="Try adjusting price, category, brand, or search."
              />
            )}
            {!loading && !error && visibleProducts.length > 0 && (
              <>
                <div className="product-grid">
                  {visibleProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpen={onOpenProduct}
                    />
                  ))}
                </div>
              </>
            )}
            {totalPages > 1 && (
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            )}
          </section>
        </section>
      </div>
    </>
  );
}
