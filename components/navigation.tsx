"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ShoppingCart, Search } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="font-display text-2xl text-primary font-bold">
            Elegance
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="font-body text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/products" className="font-body text-foreground hover:text-primary transition-colors">
              Products
            </Link>
            <Link href="/contact" className="font-body text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted transition-colors">
              <Search size={20} className="text-foreground" />
            </button>
            <Link href="/cart" className="p-2 hover:bg-muted transition-colors relative">
              <ShoppingCart size={20} className="text-foreground" />
              <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-accent-foreground text-xs flex items-center justify-center">
                2
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-muted transition-colors">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block px-4 py-2 font-body text-foreground hover:bg-muted transition-colors">
              Home
            </Link>
            <Link
              href="/products"
              className="block px-4 py-2 font-body text-foreground hover:bg-muted transition-colors"
            >
              Products
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-2 font-body text-foreground hover:bg-muted transition-colors"
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
