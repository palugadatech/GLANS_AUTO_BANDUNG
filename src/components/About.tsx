import { ShieldCheck, Target, Award } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative max-w-xl mx-auto lg:mx-0 order-2 lg:order-1">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-700 bg-muted">
               <img 
                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Glans Auto Bandung Detailing" 
                className="object-cover w-full h-full"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <p className="text-white font-bold text-xl leading-tight text-center lg:text-left">
                  "Kualitas adalah prioritas utama kami dalam setiap pengerjaan."
                </p>
              </div>
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-8 rounded-3xl shadow-2xl hidden md:block animate-bounce-slow">
              <p className="text-4xl font-black">4.9</p>
              <p className="text-sm font-bold uppercase tracking-tighter opacity-80">Rating Google</p>
            </div>
          </div>

          <div className="space-y-10 text-center lg:text-left order-1 lg:order-2">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-bold text-primary tracking-wider uppercase">
                Siapa Kami
              </div>
              <h2 className="text-4xl font-black tracking-tighter sm:text-5xl lg:text-6xl">
                DEDIKASI UNTUK <br />
                <span className="text-primary">HASIL SEMPURNA.</span>
              </h2>
              <p className="text-muted-foreground text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0">
                GLANS AUTO BANDUNG hadir dengan komitmen memberikan perawatan kendaraan yang mendalam hingga ke detail terkecil. Kami bukan sekadar tempat cuci, kami adalah partner perawatan kendaraan Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 max-w-2xl mx-auto lg:mx-0">
              <div className="space-y-3 group">
                <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors mx-auto lg:mx-0">
                  <ShieldCheck size={28} />
                </div>
                <h3 className="font-bold text-xl">Produk Mandiri</h3>
                <p className="text-muted-foreground">Menggunakan semir ban premium buatan sendiri yang awet & tahan lama.</p>
              </div>
              <div className="space-y-3 group">
                <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors mx-auto lg:mx-0">
                  <Target size={28} />
                </div>
                <h3 className="font-bold text-xl">Sangat Detail</h3>
                <p className="text-muted-foreground">Pengerjaan teliti hingga ke lubang baut dan sela-sela terkecil.</p>
              </div>
              <div className="space-y-3 group sm:col-span-2 lg:col-span-1">
                <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors mx-auto lg:mx-0">
                  <Award size={28} />
                </div>
                <h3 className="font-bold text-xl">Terpercaya</h3>
                <p className="text-muted-foreground">Rating 4.9 dari ratusan ulasan asli pelanggan di Google Maps.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
