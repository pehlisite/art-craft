"use client"
import React, { useState } from 'react';
import { SearchBar } from './Input';

interface NavItem {
  label: string;
  href: string;
}

interface NavbarProps {
  cartCount?: number;
  onSearch?: (value: string) => void;
  className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ 
  cartCount = 0, 
  onSearch,
  className = '' 
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'Collections', href: '/collections' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav className={`
        sticky 
        top-0 
        z-50 
        bg-white 
        border-b 
        border-border
        ${className}
      `}>
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="/" className="flex-shrink-0">
              <h1 className="text-2xl md:text-3xl font-serif font-bold text-text-primary tracking-tight">
                ARTIFACT
              </h1>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="
                    relative
                    text-text-primary 
                    hover:text-text-secondary 
                    transition-colors 
                    font-medium
                    text-sm
                    tracking-wide
                    group
                  "
                >
                  {item.label}
                  <span className="
                    absolute 
                    bottom-0 
                    left-0 
                    w-0 
                    h-0.5 
                    bg-accent 
                    transition-all 
                    duration-300 
                    group-hover:w-full
                  " />
                </a>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-6">
              {/* Search Icon */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-text-primary hover:text-text-secondary transition-colors"
                aria-label="Search"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>

              {/* User Icon */}
              <a
                href="/account"
                className="hidden sm:block text-text-primary hover:text-text-secondary transition-colors"
                aria-label="Account"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </a>

              {/* Cart Icon */}
              <a
                href="/cart"
                className="relative text-text-primary hover:text-text-secondary transition-colors"
                aria-label="Cart"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {cartCount > 0 && (
                  <span className="
                    absolute 
                    -top-2 
                    -right-2 
                    bg-accent 
                    text-text-primary 
                    text-xs 
                    font-medium 
                    rounded-full 
                    w-5 
                    h-5 
                    flex 
                    items-center 
                    justify-center
                  ">
                    {cartCount}
                  </span>
                )}
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-text-primary"
                aria-label="Menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar Dropdown */}
        {isSearchOpen && (
          <div className="border-t border-border bg-secondary py-6 px-6 lg:px-16">
            <div className="max-w-2xl mx-auto">
              <SearchBar
                placeholder="Search for products..."
                onSearch={(value) => {
                  onSearch?.(value);
                  setIsSearchOpen(false);
                }}
              />
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-white">
            <div className="px-6 py-6 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-text-primary hover:text-text-secondary transition-colors font-medium py-2"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/account"
                className="block text-text-primary hover:text-text-secondary transition-colors font-medium py-2 sm:hidden"
              >
                Account
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;