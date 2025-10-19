"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ChatBot from "@/components/chatbot"
import { Heart } from "lucide-react"

export default function ProductsPage() {
  const [favorites, setFavorites] = useState<number[]>([])
  const [selectedCategory, setSelectedCategory] = useState("All")

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }

  const categories = ["All", "Shirts", "Blazers", "Trousers", "Dresses", "Accessories"]

  const products = [
    { id: 1, name: "Linen Shirt", price: "2,490,000 VND", category: "Shirts", image: "/elegant-beige-linen-shirt.jpg" },
    {
      id: 2,
      name: "Tailored Blazer",
      price: "4,990,000 VND",
      category: "Blazers",
      image: "/brown-tailored-blazer.jpg",
    },
    {
      id: 3,
      name: "Wide Leg Trousers",
      price: "3,290,000 VND",
      category: "Trousers",
      image: "/beige-wide-leg-trousers.jpg",
    },
    { id: 4, name: "Silk Dress", price: "5,490,000 VND", category: "Dresses", image: "/elegant-silk-dress-brown.jpg" },
    { id: 5, name: "Cotton T-Shirt", price: "1,290,000 VND", category: "Shirts", image: "/beige-cotton-tshirt.jpg" },
    { id: 6, name: "Wool Coat", price: "7,990,000 VND", category: "Blazers", image: "/brown-wool-coat-elegant.jpg" },
    { id: 7, name: "Leather Belt", price: "890,000 VND", category: "Accessories", image: "/brown-leather-belt.png" },
    {
      id: 8,
      name: "Cashmere Sweater",
      price: "3,990,000 VND",
      category: "Shirts",
      image: "/beige-cashmere-sweater.jpg",
    },
  ]

  const filteredProducts =
    selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <h1 className="font-display text-5xl md:text-6xl text-foreground mb-4">Our Collection</h1>
        <p className="text-muted-foreground text-lg mb-12">Explore our complete range of elegant fashion pieces</p>

        {/* Category Filter */}
        <div className="mb-12 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 font-display transition-colors duration-300 ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group">
              <div className="relative overflow-hidden bg-muted mb-4 aspect-[3/4]">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur hover:bg-background transition-colors"
                >
                  <Heart
                    size={20}
                    className={favorites.includes(product.id) ? "fill-accent text-accent" : "text-foreground"}
                  />
                </button>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xl text-foreground">{product.name}</h3>
                <p className="font-body text-lg text-primary font-semibold">{product.price}</p>
                <button className="w-full py-3 bg-secondary text-secondary-foreground font-display hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
      <ChatBot />
    </main>
  )
}
