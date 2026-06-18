import {
  CircleUserRound,
  Menu,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  User,
} from "lucide-react";
import type React from 'react'
import { categoryLabel, categorySlug } from "../lib/format";
import type { Category } from "../types";

type AppHeaderProps = {
  searchValue: string;
  categories?: Category[];
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
  onSearchValueChange: (value: string) => void;
  onSearchSubmit: () => void;
  onFilterClick?: () => void;
  showFilterButton?: boolean;
};

export function AppHeader({
  searchValue,
  categories = [],
  selectedCategory = "",
  onCategoryChange,
  onSearchValueChange,
  onSearchSubmit,
  onFilterClick,
  showFilterButton = false,
}: AppHeaderProps) {
  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    onSearchSubmit();
  };

  return (
    <>
      <header className="app-header">
        <div className="header-container">
          <button
            type="button"
            className="header-icon-button header-desktop-action"
            aria-label="Open menu"
          >
            <Menu size={28} aria-hidden="true" />
          </button>

          <form className="header-search" onSubmit={handleSubmit} role="search">
            <select
              className="search-category-select"
              aria-label="Search category"
              value={selectedCategory}
              onChange={(event) => onCategoryChange?.(event.target.value)}
            >
              <option value="">All</option>
              {categories.map((category) => (
                <option
                  key={categorySlug(category)}
                  value={categorySlug(category)}
                >
                  {categoryLabel(category)}
                </option>
              ))}
            </select>
            <input
              type="search"
              placeholder="Search"
              value={searchValue}
              onChange={(event) => onSearchValueChange(event.target.value)}
            />
            <button
              type="submit"
              className="search-submit-button"
              aria-label="Search"
            >
              <Search size={26} aria-hidden="true" />
            </button>
          </form>

          <nav className="header-actions" aria-label="Quick actions">
            <button
              type="button"
              className="header-icon-button"
              aria-label="Cart"
            >
              <ShoppingCart size={25} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="header-icon-button"
              aria-label="Account"
            >
              <CircleUserRound size={24} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="header-icon-button"
              aria-label="Profile"
            >
              <User size={24} aria-hidden="true" />
            </button>
          </nav>
        </div>
      </header>

      <nav className="mobile-footer" aria-label="Mobile actions">
        <button type="button" aria-label="Menu">
          <Menu size={24} aria-hidden="true" />
          <span>Menu</span>
        </button>
        {showFilterButton && (
          <button type="button" aria-label="Filters" onClick={onFilterClick}>
            <SlidersHorizontal size={24} aria-hidden="true" />
            <span>Filters</span>
          </button>
        )}
        <button type="button" aria-label="Cart">
          <ShoppingCart size={24} aria-hidden="true" />
          <span>Cart</span>
        </button>
        <button type="button" aria-label="Account">
          <CircleUserRound size={24} aria-hidden="true" />
          <span>Account</span>
        </button>
        <button type="button" aria-label="Profile">
          <User size={24} aria-hidden="true" />
          <span>Profile</span>
        </button>
      </nav>
    </>
  );
}
