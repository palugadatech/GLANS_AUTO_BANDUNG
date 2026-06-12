import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bike, Car, Sparkles, Shield, Wind, Droplets } from "lucide-react"

const services = [
  {
    title: "Moto Wash",
    description: "Cuci steam motor detail, bersih hingga ke lubang baut dan kolong.",
    icon: Bike,
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    title: "Car Wash",
    description: "Cuci mobil bersih maksimal, pengeringan sempurna tanpa flek air.",
    icon: Car,
    color: "bg-indigo-500/10 text-indigo-500",
  },
  {
    title: "Auto Detailing",
    description: "Menghilangkan jamur body/kaca, poles lampu kusam menjadi bening kembali.",
    icon: Sparkles,
    color: "bg-yellow-500/10 text-yellow-500",
  },
  {
    title: "Nano Ceramic",
    description: "Perlindungan cat maksimal, efek daun talas, kilau tahan lama.",
    icon: Shield,
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    title: "Interior Detailing",
    description: "Pembersihan kabin mendalam, interior fresh, wangi, dan bebas bakteri.",
    icon: Wind,
    color: "bg-teal-500/10 text-teal-500",
  },
  {
    title: "Specialist Treatment",
    description: "Waterspot remover dan pembersihan ruang mesin secara aman.",
    icon: Droplets,
    color: "bg-orange-500/10 text-orange-500",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container px-4 md:px-6 relative z-10 mx-auto">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-bold text-primary tracking-wider uppercase">
            Layanan Unggulan
          </div>
          <h2 className="text-4xl font-black tracking-tighter sm:text-5xl lg:text-6xl">
            SOLUSI TERBAIK UNTUK <br />
            <span className="text-primary uppercase">Kendaraan Anda.</span>
          </h2>
          <p className="max-w-[700px] text-muted-foreground text-xl leading-relaxed">
            Pilih perawatan yang tepat untuk mengembalikan kilau dan melindungi investasi kendaraan Anda. Kami melayani dengan sepenuh hati.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-2 border-muted bg-card/50 backdrop-blur-sm relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary transform scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
              <CardHeader className="pt-10 flex flex-col items-center">
                <div className={`mb-6 w-20 h-20 rounded-2xl ${service.color} flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  <service.icon size={40} />
                </div>
                <CardTitle className="text-2xl font-bold tracking-tight">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="pb-10 px-8">
                <CardDescription className="text-lg leading-relaxed text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
