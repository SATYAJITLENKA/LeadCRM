"use client";
import Image from "next/image";
import { useState } from "react";

export const Hero = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false); 

  const toggleMenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-[999]">
      <div className="flex justify-between items-center py-3 px-6 max-w-7xl mx-auto">
        <div className="flex items-center text-xl font-bold text-[#1a3e62]">
          <Image
            src="/image1.png"
            alt="LeadCRM.io Logo"
            width={160}
            height={60}
            className="mr-2"
          />
        </div>
        <nav className="hidden md:flex items-center gap-6 text-gray-700 relative">
          <div className="relative cursor-pointer">
            <button
              onClick={() => toggleMenu("product")}
              className="hover:text-[#1a3e62] flex items-center gap-1"
            >
              Product
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  openMenu === "product" ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {openMenu === "product" && (
              <div className="absolute top-8 left-0 w-48 bg-white shadow-lg border rounded-lg p-2">
                <a className="block px-3 py-2 hover:bg-gray-100 rounded" href="#">
                  Overview
                </a>
                <a className="block px-3 py-2 hover:bg-gray-100 rounded" href="#">
                  CRM Features
                </a>
                <a className="block px-3 py-2 hover:bg-gray-100 rounded" href="#">
                  Lead Management
                </a>
                <a className="block px-3 py-2 hover:bg-gray-100 rounded" href="#">
                  Automation Tools
                </a>
              </div>
            )}
          </div>

          <a href="#" className="hover:text-[#1a3e62]">Pricing</a>
          <a href="#" className="hover:text-[#1a3e62]">Resources</a>
          <a href="#" className="hover:text-[#1a3e62]">Company</a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button className="bg-[#1a3e62] text-white font-medium px-6 py-2 rounded-xl hover:bg-[#3B82F6]">
            Get your free account
          </button>

          <button className="flex items-center gap-2 border border-gray-300 text-[#1a3e62] font-medium px-6 py-2 rounded-xl hover:border-[#1a3e62] hover:bg-gray-50">
            <span className="text-xl">&#x2192;</span> Login
          </button>
        </div>

        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="block w-6 h-[2px] bg-black" />
          <span className="block w-6 h-[2px] bg-black" />
          <span className="block w-6 h-[2px] bg-black" />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg border-t px-6 pb-4 animate-slideDown">
          <div className="border-b py-3">
            <button
              onClick={() => toggleMenu("mobile-product")}
              className="flex justify-between w-full text-left text-gray-700 font-medium"
            >
              Product
              <svg
                className={`w-4 h-4 transition-transform ${
                  openMenu === "mobile-product" ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {openMenu === "mobile-product" && (
              <div className="pl-4 mt-2 flex flex-col gap-2">
                <a href="#" className="text-gray-600">Overview</a>
                <a href="#" className="text-gray-600">CRM Features</a>
                <a href="#" className="text-gray-600">Lead Management</a>
                <a href="#" className="text-gray-600">Automation Tools</a>
              </div>
            )}
          </div>

          <a className="block py-3 border-b text-gray-700" href="#">
            Pricing
          </a>
          <a className="block py-3 border-b text-gray-700" href="#">
            Resources
          </a>
          <a className="block py-3 border-b text-gray-700" href="#">
            Company
          </a>

          <div className="mt-4 flex flex-col gap-3">
            <button className="bg-[#1a3e62] text-white font-medium w-full py-2 rounded-xl">
              Get your free account
            </button>

            <button className="border border-gray-300 text-[#1a3e62] font-medium py-2 rounded-xl">
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
