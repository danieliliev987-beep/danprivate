"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center">
              <div className="flex items-center gap-1">
                <span className="text-2xl font-bold text-[#002B5C]">adesso</span>
                <span className="text-2xl font-bold text-[#002B5C]">.</span>
                <span className="text-2xl font-bold text-[#0066CC]">it</span>
                <svg className="w-4 h-4 text-[#0066CC] ml-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" transform="rotate(90 12 12)" />
                </svg>
              </div>
            </a>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cerca"
                className="w-full border border-gray-300 rounded-sm px-4 py-2 pr-12 text-sm focus:outline-none focus:border-[#0066CC]"
              />
              <button className="absolute right-0 top-0 h-full bg-[#0066CC] px-3 flex items-center justify-center rounded-r-sm hover:bg-blue-700 transition-colors">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#chi-siamo" className="flex flex-col items-center text-[#002B5C] hover:text-[#0066CC] transition-colors group">
              <svg className="w-6 h-6 mb-1 text-[#0066CC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-xs font-medium">Chi siamo</span>
            </a>
            <a href="#lavora" className="flex flex-col items-center text-[#002B5C] hover:text-[#0066CC] transition-colors">
              <svg className="w-6 h-6 mb-1 text-[#0066CC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-xs font-medium">Lavora con noi</span>
            </a>
            <a href="#cosa-lavoriamo" className="flex flex-col items-center text-[#002B5C] hover:text-[#0066CC] transition-colors">
              <svg className="w-6 h-6 mb-1 text-[#0066CC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <span className="text-xs font-medium">Su cosa lavoriamo</span>
            </a>
            {/* Language Switcher */}
            <div className="flex items-center gap-1 ml-2 border-l pl-4">
              <a href="#" className="text-xs font-bold text-[#0066CC]">it</a>
              <span className="text-gray-300 text-xs">|</span>
              <a href="#" className="text-xs text-gray-500 hover:text-[#0066CC]">en</a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-[#002B5C]"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t pt-4">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Cerca"
                className="w-full border border-gray-300 rounded-sm px-4 py-2 pr-12 text-sm focus:outline-none focus:border-[#0066CC]"
              />
              <button className="absolute right-0 top-0 h-full bg-[#0066CC] px-3 flex items-center justify-center rounded-r-sm">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-3">
              <a href="#chi-siamo" className="text-sm font-medium text-[#002B5C] hover:text-[#0066CC] py-1">Chi siamo</a>
              <a href="#lavora" className="text-sm font-medium text-[#002B5C] hover:text-[#0066CC] py-1">Lavora con noi</a>
              <a href="#cosa-lavoriamo" className="text-sm font-medium text-[#002B5C] hover:text-[#0066CC] py-1">Su cosa lavoriamo</a>
              <div className="flex gap-2 pt-2 border-t">
                <a href="#" className="text-sm font-bold text-[#0066CC]">it</a>
                <span className="text-gray-300">|</span>
                <a href="#" className="text-sm text-gray-500">en</a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
