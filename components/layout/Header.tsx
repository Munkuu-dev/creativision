"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useContent } from "@/context/ContentContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CartButton } from "@/components/cart/CartButtons";
import {
  MenuIcon,
  CloseIcon,
  SearchIcon,
  MicroscopeIcon,
  ArrowRightIcon,
  SparklesIcon,
} from "@/components/ui/Icons";

export function Header() {
  const { t, getLocalized } = useLanguage();
  const { devices: devicesData, news: newsData } = useContent();
  const pathname = usePathname();
  const router = useRouter();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close search on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/devices", label: t("nav.devices") },
    { href: "/news", label: t("nav.news") },
    { href: "/contact", label: t("nav.contact") },
  ];

  // Global search filtering
  const filteredDevices = searchQuery.trim()
    ? devicesData.filter((d) =>
        getLocalized(d.name).toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.modelNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 3)
    : [];

  const filteredNews = searchQuery.trim()
    ? newsData.filter((n) =>
        getLocalized(n.title).toLowerCase().includes(searchQuery.toLowerCase()) ||
        getLocalized(n.excerpt).toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 2)
    : [];

  const hasSearchResults = filteredDevices.length > 0 || filteredNews.length > 0;

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80"
          : "bg-white border-b border-slate-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-2 min-[400px]:gap-4">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 min-[360px]:gap-2.5 min-[400px]:gap-3.5 group shrink-0"
          >
            <div className="w-10 h-10 min-[360px]:w-11 min-[360px]:h-11 min-[400px]:w-13 min-[400px]:h-13 sm:w-14 sm:h-14 rounded-2xl bg-white border border-slate-200/90 p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform overflow-hidden">
              <Image
                src="/logo.png"
                alt="CreatiVision Logo"
                width={56}
                height={56}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg min-[360px]:text-xl min-[400px]:text-2xl tracking-tight text-slate-900 group-hover:text-sky-600 transition-colors">
                Creati<span className="text-sky-600 font-bold">Vision</span>
              </span>
              <span className="font-[Arial,Helvetica,sans-serif] text-[9px] min-[360px]:text-[10px] min-[400px]:text-[11px] font-bold text-slate-500 -mt-0.5">
                Startup company at NUM
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap px-2 xl:px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-sky-600 bg-sky-50/80 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions: Search + Lang + CTA */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            {/* Live Search Input */}
            <div className="relative" ref={searchContainerRef}>
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => setSearchOpen(true)}
                  placeholder={t("nav.searchPlaceholder")}
                  className="w-32 xl:w-72 pl-9 pr-3 py-1.5 text-xs rounded-full border border-slate-200 bg-slate-50/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all placeholder:text-slate-600"
                />
                <SearchIcon
                  size={15}
                  className="absolute left-3 text-slate-600 pointer-events-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSearchOpen(false);
                    }}
                    className="absolute right-2.5 text-slate-600 hover:text-slate-600"
                    aria-label="Clear search"
                  >
                    <CloseIcon size={14} />
                  </button>
                )}
              </div>

              {/* Search dropdown results */}
              {searchOpen && searchQuery.trim().length > 1 && (
                <div className="absolute right-0 mt-2 w-96 rounded-2xl bg-white shadow-2xl border border-slate-200 p-3 z-50 animate-fade-in max-h-[480px] overflow-y-auto">
                  {!hasSearchResults ? (
                    <div className="py-6 text-center text-xs text-slate-500">
                      No results for &ldquo;{searchQuery}&rdquo;
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredDevices.length > 0 && (
                        <div>
                          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-600 px-2 py-1">
                            {t("nav.devices")}
                          </div>
                          {filteredDevices.map((dev) => (
                            <Link
                              key={dev.id}
                              href={`/devices/${dev.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center text-sky-600 shrink-0">
                                <MicroscopeIcon size={16} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-xs font-semibold text-slate-900 truncate group-hover:text-sky-600">
                                  {getLocalized(dev.name)}
                                </div>
                                <div className="text-[11px] text-slate-600">{dev.modelNumber}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}

                      {filteredNews.length > 0 && (
                        <div className="border-t border-slate-100 pt-2">
                          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-600 px-2 py-1">
                            {t("nav.news")}
                          </div>
                          {filteredNews.map((news) => (
                            <Link
                              key={news.id}
                              href={`/news/${news.slug}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                                <SparklesIcon size={16} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-xs font-semibold text-slate-900 truncate group-hover:text-amber-600">
                                  {getLocalized(news.title)}
                                </div>
                                <div className="text-[11px] text-slate-600">{news.publishedAt}</div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Cart */}
            <CartButton />

            {/* Quote Action */}
            <Link
              href="/devices"
              className="inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-sm hover:shadow-md hover:shadow-sky-500/20 transition-all active:scale-95"
            >
              <span>{t("nav.quote")}</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>

          {/* Mobile menu and search button */}
          <div className="flex items-center gap-1 min-[400px]:gap-2 lg:hidden">
            <LanguageSwitcher />
            <CartButton />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 min-[400px]:p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-b border-slate-200 bg-white/95 backdrop-blur-lg px-4 pt-3 pb-6 animate-fade-in">
          {/* Mobile Search */}
          <div className="relative mb-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("nav.searchPlaceholder")}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <SearchIcon size={18} className="absolute left-3.5 top-2.5 text-slate-600" />
          </div>

          {/* Mobile search quick results if typing */}
          {searchQuery.trim().length > 1 && (
            <div className="mb-4 p-3 bg-slate-50 rounded-xl border border-slate-200 max-h-48 overflow-y-auto">
              {filteredDevices.map((d) => (
                <Link
                  key={d.id}
                  href={`/devices/${d.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-1.5 text-xs font-semibold text-slate-800 hover:text-sky-600"
                >
                  🔬 {getLocalized(d.name)}
                </Link>
              ))}
            </div>
          )}

          {/* Mobile Links */}
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-sky-50 text-sky-700 font-bold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/devices"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold shadow-md active:scale-95 transition-transform"
              >
                <span>{t("nav.quote")}</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
