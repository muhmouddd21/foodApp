"use client"
import Link from "next/link";
import Logo from "../logo/Logo";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import ProfileIcon from "../profileIcon/ProfileIcon";
import { IUser } from "@/constants/types";

export default function Header({ user }: { user: IUser | null }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/orders", label: "Orders" },
    { href: "/favourites", label: "Favourites" },
  ];

  return (
    <header className="bg-primary text-gray-950 shadow-md fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        {/* Left: Logo + Nav */}
        <div className="flex flex-row gap-10 items-center">
          <Logo />
          <nav className="hidden md:flex items-center gap-8 font-medium">
            {navLinks.map((link) => (
              <Link
                href={link.href}
                key={link.label}
                className="hover:text-gray-400 transition-colors duration-300 hover:scale-105"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: User / Auth buttons */}
        <div className="flex items-center gap-4">
          {!user?.email ? (
            <>
              <nav className="hidden md:flex gap-6">
                <Link
                  href="/login"
                  className="hover:text-gray-400 font-medium flex items-center hover:scale-105 transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="bg-gray-950 text-gray-200 px-4 py-2 rounded-full font-semibold hover:bg-gray-50 hover:text-gray-900 hover:scale-105 transition duration-200"
                >
                  Sign Up
                </Link>
              </nav>
            </>
          ) : (
            <Link href="/profile" className="flex items-center">
              <ProfileIcon user={user} />
            </Link>
          )}

          {/* Mobile menu toggle */}
          <button
            className="md:hidden flex items-center cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-primary text-gray-950 shadow-inner">
          <nav className="flex flex-col items-center gap-4 py-4 font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:text-gray-400 transition"
              >
                {link.label}
              </Link>
            ))}

            {!user?.email && (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="hover:text-gray-400"
                >
                  Sign In
                </Link>

                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="bg-gray-950 text-gray-200 px-4 py-2 rounded-full font-semibold hover:bg-gray-50 hover:text-gray-900 transition duration-200"
                >
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}