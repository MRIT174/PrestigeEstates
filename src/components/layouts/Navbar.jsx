"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Plus, Menu, X } from "lucide-react";
import { useSession, signOut } from "next-auth/react";

const Navbar = () => {
  const { status } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isLoggedIn = status === "authenticated";

  const handleLogout = () => {
    signOut({ callbackUrl: "/" });
  };

  // Active link style
  const linkClasses = (path) =>
    `px-4 py-2 rounded-lg transition ${
      pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
    }`;

  return (
    <nav className="relative w-full bg-white h-16">
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Home className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl">
            Prestige<span className="text-blue-600">Estates</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/" className={linkClasses("/")}>
            Home
          </Link>

          <Link href="/properties" className={linkClasses("/properties")}>
            Properties
          </Link>

          {isLoggedIn ? (
            <>
              <Link
                href="/add-property"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="w-4 h-4" />
                Add Listing
              </Link>

              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 text-gray-700 hover:text-blue-600 transition"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white shadow-lg z-50">
          <div className="flex flex-col gap-3 p-4">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={linkClasses("/")}
            >
              Home
            </Link>

            <Link
              href="/properties"
              onClick={() => setIsOpen(false)}
              className={linkClasses("/properties")}
            >
              Properties
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  href="/add-property"
                  onClick={() => setIsOpen(false)}
                  className="py-2 text-center bg-blue-600 text-white rounded-lg"
                >
                  Add Listing
                </Link>

                <button
                  onClick={handleLogout}
                  className="py-2 bg-gray-100 rounded-lg"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="py-2 text-center bg-gray-100 rounded-lg"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="py-2 text-center bg-blue-600 text-white rounded-lg"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
