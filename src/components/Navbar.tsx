import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Tentang", href: "#about" },
  { name: "Layanan", href: "#services" },
  { name: "Testimoni", href: "#testimonials" },
  { name: "Kontak", href: "#contact" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled 
          ? "bg-background/95 backdrop-blur-md py-3 shadow-md border-b" 
          : "bg-transparent py-5"
      )}
    >
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex-shrink-0">
            <a 
              href="#home" 
              className={cn(
                "text-2xl font-black tracking-tighter transition-colors",
                !scrolled && !isOpen ? "text-white" : "text-primary"
              )}
            >
              GLANS<span className={scrolled || isOpen ? "text-foreground" : "text-white/80"}>AUTO</span>
            </a>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-semibold transition-all hover:opacity-100 rounded-full",
                  scrolled 
                    ? "text-muted-foreground hover:text-primary hover:bg-primary/5" 
                    : "text-white/80 hover:text-white hover:bg-white/10"
                )}
              >
                {link.name}
              </a>
            ))}
            <div className="ml-4">
              <a 
                href="#contact" 
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 active:scale-95",
                  scrolled
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-white text-black shadow-xl"
                )}
              >
                Booking Now
              </a>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-full transition-colors",
                scrolled || isOpen ? "text-foreground bg-muted" : "text-white bg-white/10"
              )}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={cn(
          "md:hidden fixed inset-0 top-[72px] bg-background z-40 transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-2xl font-bold text-foreground hover:text-primary transition-colors py-2 border-b border-muted"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/6285285822003"
            className="mt-4 bg-green-600 text-white text-center py-4 rounded-xl font-bold text-lg shadow-lg"
            onClick={() => setIsOpen(false)}
          >
            Hubungi WhatsApp
          </a>
        </div>
      </div>
    </nav>
  )
}
