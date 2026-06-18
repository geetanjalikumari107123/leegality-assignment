import type React from "react";
import { RotateCcw, Search, X } from "lucide-react";
import { categoryLabel, categorySlug } from "../lib/format";
import type { Category, Filters } from "../types";

type FiltersPanelProps = {
  filters: Filters;
  categories: Category[];
  availableBrands: string[];
  searchTerm: string;
  hideCategories?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
  onSearchChange: (value: string) => void;
  onChange: (filters: Filters) => void;
  onReset: () => void;
};

export function FiltersPanel({
  filters,
  categories,
  availableBrands,
  searchTerm,
  hideCategories = false,
  isOpen = false,
  onClose,
  onSearchChange,
  onChange,
  onReset,
}: FiltersPanelProps) {
  const handleCategoryToggle = (category: string) => {
    onChange({
      ...filters,
      category: filters.category === category ? "" : category,
      brands: [],
    });
  };

  const handleBrandToggle = (brand: string) => {
    const nextBrands = filters.brands.includes(brand)
      ? filters.brands.filter((item) => item !== brand)
      : [...filters.brands, brand];

    onChange({ ...filters, brands: nextBrands });
  };

  return (
    <aside
      className={isOpen ? "filters-panel is-open" : "filters-panel"}
      aria-label="Product filters"
    >
      <div className="mobile-filter-heading">
        <h2>Filters</h2>
        <button type="button" onClick={onClose} aria-label="Close filters">
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <label className="sidebar-search">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          placeholder="Search..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      {!hideCategories && (
        <div className="filter-section">
          <div className="filter-section-heading">
            <h3>Categories</h3>
            <button
              type="button"
              className="reset-icon-button"
              onClick={onReset}
              aria-label="Reset filters"
            >
              <RotateCcw size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="check-list">
            {categories.map((category) => {
              const slug = categorySlug(category);
              return (
                <label key={slug} className="check-row">
                  <input
                    type="checkbox"
                    checked={filters.category === slug}
                    onChange={() => handleCategoryToggle(slug)}
                  />
                  <span>{categoryLabel(category)}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      <form
        className="filter-section"
        onSubmit={(event: React.SyntheticEvent<HTMLFormElement>) =>
          event.preventDefault()
        }
        aria-label="Price range"
      >
        <h3>Price Range</h3>
        <div className="price-grid">
          <label className="field-group">
            <span>Min</span>
            <input
              min="0"
              type="number"
              inputMode="decimal"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(event) =>
                onChange({ ...filters, minPrice: event.target.value })
              }
            />
          </label>
          <label className="field-group">
            <span>Max</span>
            <input
              min="0"
              type="number"
              inputMode="decimal"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(event) =>
                onChange({ ...filters, maxPrice: event.target.value })
              }
            />
          </label>
        </div>
        <button type="button" className="apply-button" onClick={onClose}>
          Apply
        </button>
      </form>

      <div className="filter-section brand-filter">
        <h3>Brands</h3>
        {availableBrands.length === 0 ? (
          <span className="muted">No brands for these results</span>
        ) : (
          <div className="check-list brand-options">
            {availableBrands.map((brand) => (
              <label key={brand} className="check-row">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => handleBrandToggle(brand)}
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
