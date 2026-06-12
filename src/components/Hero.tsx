import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MessageCircle, MapPin } from "lucide-react"

export default function Hero() {
  const whatsappUrl = "https://wa.me/6285285822003?text=Halo%20Glans%20Auto%20Bandung%2C%20saya%20ingin%20tanya%20mengenai%20layanan%20perawatan%20kendaraan..."
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=GLANS+AUTO+BANDUNG+Jl.+Cibogo+No.38B"

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with optimized overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-background" />
      </div>
      
      <div className="container relative z-10 px-4 md:px-6 text-center text-white">
        <div className="space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-md text-primary-foreground text-xs font-bold tracking-widest uppercase animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Premium Detailing & Coating
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            KILAU <span className="text-primary">MAKSIMAL</span><br />
            SETIAP <span className="italic font-serif">DETAIL.</span>
          </h1>
          
          <p className="mx-auto max-w-[700px] text-lg md:text-2xl text-white/80 font-medium animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
            Spesialis Steam Wash, Detailing, dan Nano Ceramic Coating dengan pengerjaan teliti hingga ke sela-sela terkecil.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-500">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }), 
                "bg-green-600 hover:bg-green-700 text-white h-14 px-8 rounded-full text-lg font-bold shadow-[0_0_20px_rgba(22,163,74,0.4)] flex items-center gap-2 group transition-all"
              )}
            >
              <MessageCircle className="group-hover:rotate-12 transition-transform" />
              Booking WhatsApp
            </a>
            <a 
              href={mapsUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }), 
                "text-white border-white/20 bg-white/5 hover:bg-white hover:text-black backdrop-blur-md h-14 px-8 rounded-full text-lg font-bold flex items-center gap-2 group transition-all"
              )}
            >
              <MapPin className="group-hover:bounce transition-transform" />
              Cek Lokasi
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-50">
        <div className="w-[2px] h-10 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  )
}
