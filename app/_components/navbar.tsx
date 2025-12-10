"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import DocumentIcon from "@/public/icons/document-icon";
import { checkAuthStatus, logout, User } from "@/lib/auth";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null); // State for the logged-in user
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, []);

  useEffect(() => {
    // Fetch user data after login
    const fetchUserData = async () => {
      try {
        const userData = await checkAuthStatus();
        setUser(userData);
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        setUser(null); // Handle error, reset user data
      }
    };

    fetchUserData();
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const handleLogout = () => {
    logout();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileMenuOpen]);

  // Download handler for admin
  const handleDownloadPdf = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://localhost:5000/api/assessments/download-pdf",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (!response.ok) {
        throw new Error("Failed to download PDF");
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "assessments.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch {
      alert("Failed to download PDF.");
    }
  };

  // Create navigation items based on authentication status
  const getNavItems = () => {
    return [
      { name: "Home", href: "/" },
      { name: "Assessment", href: "/assessment" },
    ];
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm transition-all duration-300 ease-in-out z-50 ${
        visible ? "translate-y-0 shadow-xs" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-xl font-bold hover:text-[#5C4EC9] transition-all duration-200"
            >
              <Image src="/gray-logo.png" alt="Logo" width={180} height={180} />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center flex-1 px-8">
            {getNavItems().map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-2 rounded-md transition-all duration-200 ${
                  isActive(item.href)
                    ? "text-[#5C4EC9] font-semibold"
                    : "text-black hover:text-[#5C4EC9]"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Auth Buttons / Avatar */}
          <div className="hidden md:flex items-center space-x-4">
            {user && user.role === "admin" && (
              <button
                onClick={handleDownloadPdf}
                title="Download Assessments PDF"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-[#5C4EC9] hover:bg-[#493cb1] transition-all cursor-pointer"
              >
                <DocumentIcon className="w-6 h-6" />
              </button>
            )}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center space-x-3 focus:outline-none cursor-pointer">
                    <div className="relative w-10 h-10 rounded-full bg-gradient-to-r from-[#6a5af9] to-[#8e4efc] flex items-center justify-center text-white font-bold text-lg shadow-md hover:scale-105 transition-transform duration-200">
                      {user.name[0]}
                    </div>
                    <span className="hidden sm:inline-block text-sm font-medium text-gray-800">
                      {user.name}
                    </span>
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="w-64 bg-white rounded-lg shadow-xl ring-1 ring-gray-100 p-3 space-y-2"
                >
                  <DropdownMenuLabel className="text-base font-semibold text-gray-800">
                    Welcome, {user.name.split(" ")[0]}
                  </DropdownMenuLabel>

                  <div className="px-2 py-1">
                    <p className=" text-gray-600">
                      Name: <strong> {user.name}</strong>
                    </p>
                    <p className="text-sm text-gray-500 my-2">
                      Email: <strong>{user.email}</strong>
                    </p>
                    <p className="text-sm text-gray-500 capitalize">
                      User Role: <strong>{user.role}</strong>
                    </p>
                  </div>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="text-sm text-red-600 hover:bg-red-100 hover:text-red-700 px-2 py-1 rounded-md transition-colors cursor-pointer"
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="bg-[#5C4EC9] text-white px-6 py-3 rounded-full font-semibold hover:bg-transparent hover:text-[#5C4EC9] border border-[#5C4EC9] transition-all duration-200 hover:shadow-lg transform hover:scale-105"
                >
                  Login
                </Link>
                <Link
                  href="/auth/sign-up"
                  className="bg-[#5C4EC9] text-white px-6 py-3 rounded-full font-semibold hover:bg-transparent hover:text-[#5C4EC9] border border-[#5C4EC9] transition-all duration-200 hover:shadow-lg transform hover:scale-105"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-all duration-200"
            >
              {isMobileMenuOpen ? (
                <HiX className="h-6 w-6" />
              ) : (
                <HiMenuAlt3 className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          ref={mobileMenuRef}
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          } overflow-hidden`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {getNavItems().map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)} // 👈 close on nav click
                className={`block px-3 py-2 rounded-md transition-all duration-200 ${
                  isActive(item.href)
                    ? "bg-[#5C4EC9] text-white font-semibold"
                    : "text-black hover:text-blue-500 hover:bg-blue-50"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 space-y-2">
              <Link
                href="/auth/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full px-3 py-2 text-gray-600 bg-primary-color hover:text-blue-500 hover:bg-blue-50 rounded-md transition-all duration-200"
              >
                Login
              </Link>
              <Link
                href="/auth/sign-up"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-[#5C4EC9] text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-all duration-200"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
