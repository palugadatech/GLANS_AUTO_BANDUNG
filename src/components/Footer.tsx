import { MessageCircle, ArrowUp } from "lucide-react"

export default function Footer() {
  const whatsappUrl = "https://wa.me/6285285822003?text=Halo%20Glans%20Auto%20Bandung%2C%20saya%20ingin%20tanya%20mengenai%20layanan%20perawatan%20kendaraan..."
  
  return (
    <footer className="bg-foreground text-background py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
      
      <div className="container px-4 md:px-6 relative z-10 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 text-center md:text-left">
          <div className="col-span-1 lg:col-span-2 space-y-6 flex flex-col items-center md:items-start">
            <h3 className="text-3xl font-black tracking-tighter uppercase">
              GLANS AUTO <span className="text-primary">BANDUNG</span>
            </h3>
            <p className="text-muted-foreground text-lg max-w-[500px]">
              Penyedia layanan perawatan kendaraan premium di Bandung. Spesialis steam wash, detailing, hingga nano ceramic coating. Kualitas terjamin untuk kendaraan kesayangan Anda.
            </p>
            <div className="flex justify-center md:justify-start gap-4 w-full">
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl font-black transition-all shadow-lg flex items-center justify-center gap-3 group w-full sm:w-auto"
              >
                <MessageCircle size={26} className="group-hover:rotate-12 transition-transform" />
                BOOKING SEKARANG
              </a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xl font-bold uppercase tracking-widest text-primary">Navigasi</h4>
            <ul className="space-y-4 text-muted-foreground font-bold">
              <li><a href="#home" className="hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2">Home</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2">Tentang Kami</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2">Layanan</a></li>
              <li><a href="#testimonials" className="hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2">Testimoni</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors flex items-center justify-center md:justify-start gap-2">Kontak</a></li>
            </ul>
          </div>
          
          <div className="space-y-6 flex flex-col items-center md:items-start">
            <h4 className="text-xl font-bold uppercase tracking-widest text-primary">Lokasi</h4>
            <p className="text-muted-foreground font-bold leading-relaxed">
              Jl. Cibogo No.38B, Sukawarna,<br />
              Kec. Sukajadi, Kota Bandung,<br />
              Jawa Barat 40164
            </p>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 text-primary font-black hover:underline group mt-2 uppercase tracking-tighter"
            >
              Kembali ke Atas <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground font-bold uppercase tracking-widest">
          <p className="text-center md:text-left order-2 md:order-1">
            © {new Date().getFullYear()} GLANS AUTO BANDUNG. All rights reserved.
          </p>
          <div className="flex gap-8 order-1 md:order-2">
            <a href="#" className="hover:text-primary transition-colors">Privasi</a>
            <a href="#" className="hover:text-primary transition-colors">Syarat</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
