import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    text: "Kalau mau bersih maximal GLANS juara banget, crew-nya ga keburu-buru tapi cekatan, detail sekali sampai lubang baut roda velg dibersihkan...",
    author: "Fikri Haikal",
    rating: 5,
  },
  {
    text: "Kemarin suami saya poles mobil Innova, hasilnya mantap di luar ekspektasi, kilaunya maksimal. Ownernya ramah, karyawan sopan.",
    author: "Siti Rahma",
    rating: 5,
  },
  {
    text: "Kualitas semir bannya basah awet premium tahan lama dan ternyata produksian sendiri semuanya.. mantap!",
    author: "Budi Santoso",
    rating: 5,
  },
  {
    text: "Kaca mobil sempet burem dan berjamur, after dibersihin disini jadi bening, nyetir malem juga enak.",
    author: "Andi Wijaya",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-bold text-primary tracking-wider uppercase">
            Testimoni
          </div>
          <h2 className="text-4xl font-black tracking-tighter sm:text-5xl uppercase">
            APA KATA <span className="text-primary">MEREKA?</span>
          </h2>
          <div className="flex items-center justify-center gap-1 pt-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="ml-3 text-xl font-black italic">4.9/5</span>
          </div>
          <p className="text-muted-foreground text-xl max-w-[700px] leading-relaxed">
            Lebih dari 115+ pelanggan puas telah memberikan ulasan bintang 5 mereka di Google Maps. Kami berkomitmen memberikan hasil terbaik.
          </p>
        </div>
        
        <div className="max-w-6xl mx-auto relative px-4 md:px-12">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-2 h-full">
                    <Card className="h-full border-muted bg-card shadow-lg relative overflow-hidden group hover:border-primary/50 transition-all duration-300">
                      <Quote className="absolute -top-4 -right-4 w-20 h-20 text-primary/5 -rotate-12 transition-transform group-hover:rotate-0" />
                      <CardContent className="flex flex-col p-8 h-full justify-between relative z-10 text-center lg:text-left">
                        <div className="space-y-6">
                          <div className="flex justify-center lg:justify-start gap-0.5">
                             {[...Array(5)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <p className="text-foreground text-lg leading-relaxed italic font-medium">
                            "{testimonial.text}"
                          </p>
                        </div>
                        <div className="mt-8 pt-6 border-t border-muted flex flex-col lg:flex-row items-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                            {testimonial.author[0]}
                          </div>
                          <p className="font-black text-sm uppercase tracking-widest text-primary">{testimonial.author}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden xl:block">
              <CarouselPrevious className="-left-16 h-12 w-12 border-primary/20 text-primary hover:bg-primary hover:text-white transition-all" />
              <CarouselNext className="-right-16 h-12 w-12 border-primary/20 text-primary hover:bg-primary hover:text-white transition-all" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  )
}
