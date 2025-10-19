"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ChatBot from "@/components/chatbot"
import { Trash2 } from "lucide-react"
import Link from "next/link"

export default function CartPage() {
  const cartItems = [
    { id: 1, name: "Linen Shirt", price: 2490000, quantity: 1, image: "/beige-linen-shirt.jpg" },
    { id: 2, name: "Tailored Blazer", price: 4990000, quantity: 1, image: "/brown-blazer.jpg" },
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 100000
  const total = subtotal + shipping

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <h1 className="font-display text-5xl md:text-6xl text-foreground mb-12">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-6 pb-6 border-b border-border">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-24 h-24 object-cover bg-muted"
                  />
                  <div className="flex-1">
                    <h3 className="font-display text-xl text-foreground mb-2">{item.name}</h3>
                    <p className="text-primary font-semibold mb-4">{item.price.toLocaleString()} VND</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-border">
                        <button className="px-3 py-1 hover:bg-muted">−</button>
                        <span className="px-4 py-1">{item.quantity}</span>
                        <button className="px-3 py-1 hover:bg-muted">+</button>
                      </div>
                      <button className="p-2 text-destructive hover:bg-destructive/10 transition-colors">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-12">Your cart is empty</p>
            )}
          </div>

          {/* Order Summary */}
          <div className="bg-secondary/5 p-8 h-fit">
            <h2 className="font-display text-2xl text-foreground mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{subtotal.toLocaleString()} VND</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Shipping</span>
                <span>{shipping.toLocaleString()} VND</span>
              </div>
              <div className="border-t border-border pt-4 flex justify-between font-display text-xl text-foreground">
                <span>Total</span>
                <span>{total.toLocaleString()} VND</span>
              </div>
            </div>
            <button className="w-full py-4 bg-primary text-primary-foreground font-display text-lg hover:bg-accent transition-colors duration-300 mb-4">
              Proceed to Checkout
            </button>
            <Link
              href="/products"
              className="block text-center py-3 border border-border text-foreground font-display hover:bg-muted transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <Footer />
      <ChatBot />
    </main>
  )
}
