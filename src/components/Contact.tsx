import { MapPin, Phone, Clock, LucideInstagram, LucideFacebook } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12 text-center lg:text-left">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-bold text-primary tracking-wider uppercase">
                Kontak & Lokasi
              </div>
              <h2 className="text-4xl font-black tracking-tighter sm:text-5xl">
                KUNJUNGI <span className="text-primary uppercase">Workshop Kami.</span>
              </h2>
              <p className="text-muted-foreground text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Silakan datang langsung atau hubungi admin kami melalui WhatsApp untuk konsultasi dan booking jadwal perawatan.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto lg:mx-0">
              <div className="p-8 rounded-3xl bg-background shadow-sm border border-muted group hover:border-primary/30 transition-all hover:shadow-xl flex flex-col items-center lg:items-start text-center lg:text-left">
                <MapPin className="w-12 h-12 text-primary mb-6 transition-transform group-hover:scale-110" />
                <h3 className="font-bold text-2xl mb-3">Alamat</h3>
                <p className="text-muted-foreground text-lg">Jl. Cibogo No.38B, Sukawarna, Kec. Sukajadi, Kota Bandung, 40164</p>
              </div>
              
              <div className="p-8 rounded-3xl bg-background shadow-sm border border-muted group hover:border-primary/30 transition-all hover:shadow-xl flex flex-col items-center lg:items-start text-center lg:text-left">
                <Phone className="w-12 h-12 text-primary mb-6 transition-transform group-hover:scale-110" />
                <h3 className="font-bold text-2xl mb-3">WhatsApp</h3>
                <p className="text-muted-foreground text-lg">0852-8582-2003</p>
              </div>
              
              <div className="p-8 rounded-3xl bg-background shadow-sm border border-muted group hover:border-primary/30 transition-all hover:shadow-xl flex flex-col items-center lg:items-start text-center lg:text-left">
                <Clock className="w-12 h-12 text-primary mb-6 transition-transform group-hover:scale-110" />
                <h3 className="font-bold text-2xl mb-3">Jam Buka</h3>
                <p className="text-muted-foreground text-lg">Senin - Minggu<br />08:00 – 20:00 WIB</p>
              </div>

              <div className="p-8 rounded-3xl bg-background shadow-sm border border-muted flex flex-col items-center lg:items-start text-center lg:text-left">
                <h3 className="font-bold text-2xl mb-6">Ikuti Kami</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all shadow-sm">
                    <LucideInstagram size={28} />
                  </a>
                  <a href="#" className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all shadow-sm">
                    <LucideFacebook size={28} />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="h-[500px] lg:h-full min-h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative group">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.026744885824!2d107.5796034!3d-6.8874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e663a8767937%3A0xe5a3c907b8979183!2sGLANS%20AUTO%20BANDUNG!5e0!3m2!1sid!2sid!4v1718160000000!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            <div className="absolute bottom-6 left-6 right-6">
              <a 
                href="https://www.google.com/maps/search/?api=1&query=GLANS+AUTO+BANDUNG+Jl.+Cibogo+No.38B"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white text-black py-4 rounded-xl font-bold text-center shadow-xl block hover:bg-primary hover:text-white transition-all"
              >
                Buka di Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
